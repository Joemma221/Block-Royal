
import { supabase } from "../lib/supabase.js";

// RÉCUPÉRER TOUS LES PRODUITS

// RÉCUPÉRER LES PRODUITS AVEC LEURS TAILLES ET STOCKS
export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      product_variants (
        id,
        size,
        stock,
        sku
      )
    `)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data.map((product) => ({
    ...product,
    sizes: product.product_variants
      .filter((variant) => variant.stock > 0)
      .map((variant) => variant.size),
    variants: product.product_variants,
  }));
}


// AJOUTER UN PRODUIT
export async function createProduct(product) {
  const { data, error } = await supabase
    .from("products")
    .insert([product])
    .select()
    .single();

  if (error) throw error;

  return data;
}

// MODIFIER UN PRODUIT
export async function updateProduct(id, updates) {
  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// SUPPRIMER UN PRODUIT
export async function deleteProduct(id) {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}

// TÉLÉVERSER UNE IMAGE PRODUIT
export async function uploadProductImage(file) {
  const extension = file.name.split(".").pop();
  const fileName = `${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) throw error;

  const { data } = supabase.storage
    .from("product-images")
    .getPublicUrl(fileName);

  return data.publicUrl;
}
