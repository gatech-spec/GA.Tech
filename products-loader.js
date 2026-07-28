// ==========================================================================
// Carrega os produtos do Supabase e monta a variável global `products`
// no mesmo formato que o site já espera:
// { id, cat, catLabel, name, desc, descLonga, price, tag, fotos }
//
// Requer que supabase-config.js já tenha rodado (supabaseClient criado).
// Ao terminar, chama window.onProductsLoaded() se essa função existir —
// defina ela no index.html/produto.html pra rodar o render() só depois
// que os produtos chegarem.
// ==========================================================================
(function () {
  window.products = [];

  supabaseClient
    .from("products")
    .select("*")
    .order("name", { ascending: true })
    .then(({ data, error }) => {
      if (error) {
        console.error("Erro ao carregar produtos do Supabase:", error);
        const grid = document.getElementById("grid");
        if (grid) {
          grid.innerHTML =
            '<p style="color:#9a9a9a;padding:40px;">Não foi possível carregar os produtos agora. Tente novamente em instantes.</p>';
        }
        return;
      }

      window.products = (data || []).map((row) => ({
        id: row.id,
        cat: row.cat || "",
        catLabel: row.cat_label || "",
        name: row.name || "",
        desc: row.description || "",
        descLonga: row.description_long || row.description || "",
        price: row.price || "",
        tag: row.tag || "",
        fotos: Array.isArray(row.fotos) ? row.fotos : []
      }));

      if (typeof window.onProductsLoaded === "function") {
        window.onProductsLoaded();
      }
    });
})();
