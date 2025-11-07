-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('producer', 'logistics', 'consumer');

-- Create enum for product status
CREATE TYPE public.product_status AS ENUM ('registered', 'in-transit', 'verified', 'delivered');

-- Create enum for event types
CREATE TYPE public.event_type AS ENUM ('registered', 'processing', 'quality-check', 'shipping', 'warehouse-arrival', 'retail-delivery');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  company_name TEXT,
  wallet_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE(user_id, role)
);

-- Create products table
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  product_name TEXT NOT NULL,
  description TEXT,
  batch_number TEXT NOT NULL UNIQUE,
  origin_location TEXT NOT NULL,
  harvest_date DATE NOT NULL,
  category TEXT,
  image_url TEXT,
  ipfs_hash TEXT,
  nft_token_id TEXT,
  status product_status DEFAULT 'registered',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create supply_chain_events table
CREATE TABLE public.supply_chain_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  event_type event_type NOT NULL,
  location TEXT NOT NULL,
  performer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  performer_address TEXT,
  notes TEXT,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supply_chain_events ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- User roles policies
CREATE POLICY "Users can view all roles"
  ON public.user_roles FOR SELECT
  USING (true);

CREATE POLICY "Users can manage own roles"
  ON public.user_roles FOR ALL
  USING (auth.uid() = user_id);

-- Products policies
CREATE POLICY "Anyone can view products"
  ON public.products FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create products"
  ON public.products FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Owners can update own products"
  ON public.products FOR UPDATE
  USING (auth.uid() = owner_id);

CREATE POLICY "Owners can delete own products"
  ON public.products FOR DELETE
  USING (auth.uid() = owner_id);

-- Supply chain events policies
CREATE POLICY "Anyone can view events"
  ON public.supply_chain_events FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create events"
  ON public.supply_chain_events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = performer_id);

-- Create function to handle user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_products_owner_id ON public.products(owner_id);
CREATE INDEX idx_products_batch_number ON public.products(batch_number);
CREATE INDEX idx_products_status ON public.products(status);
CREATE INDEX idx_events_product_id ON public.supply_chain_events(product_id);
CREATE INDEX idx_events_performer_id ON public.supply_chain_events(performer_id);
CREATE INDEX idx_user_roles_user_id ON public.user_roles(user_id);
