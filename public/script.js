const data = {
  produtos: [

    {
      id: 1,
      nome: "Camisa Cruzeiro",
      preco: 299,
      categoria: "Camisas",
      imagem: "camisa.cruzeiro.webp",
      descricao: "Camisa oficial do Cruzeiro.",
      emEstoque: true
    },

    {
      id: 2,
      nome: "Camisa Real Madrid",
      preco: 349,
      categoria: "Camisas",
      imagem: "camisa.realmadrid.avif",
      descricao: "Camisa oficial do Real Madrid.",
      emEstoque: true
    },

    {
      id: 3,
      nome: "Camisa Bayern Munchen",
      preco: 499,
      categoria: "Camisas",
      imagem: "camisa.bayern.webp",
      descricao: "Camisa oficial do Bayern Munchen.",
      emEstoque: true
    },

    {
      id: 4,
      nome: "Camisa Atlético Mineiro",
      preco: 199,
      categoria: "Camisas",
      imagem:"Camisa.Atlético.webp",
      descricao: "Camisa do Atlético Mineiro",
      emEstoque: false
    },

    {
      id: 5,
      nome: "Camisa Flamengo",
      preco: 200,
      categoria: "Camisa",
      imagem: "camisa.flamengo.webp",
      descricao: "Camisa do Flamengo",
      emEstoque: true
    },

    {
      id: 6,
      nome: "Camisa Barcelona",
      preco: 300,
      categoria: "Camisas",
      imagem: "camisa.barcelona.webp",
      descricao: "Camisa do Barcelona",
      emEstoque: true
    },

    {
      id: 7,
      nome: "Camisa Paris Saint Germain",
      preco: 400,
      categoria:"Camisas",
      imagem:"camisa.psg.webp",
      descricao: "Camisa do Paris Saint Germain",
      emEstoque: false
    },
    
    {
      id:8,
      nome: "Camisa Manchester United",
      preco:450,
      categoria:"Camisas",
      imagem:"camisa.united.webp",
      descricao: "Camisa do Manchester United",
      emEstoque: true
    },

    {
      id:9,
      nome: "Camisa do Manchester City",
      preco:450,
      categoria: "Camisas",
      imagem:"camisa.city.webp",
      descricao: "Camisa do Manchester City",
      emEstoque: false
    },

    {
      id:10,
      nome: "Camisa do Milan",
      preco:350,
      categoria:"Camisas",
      imagem:"camisa.milan.webp",
      descricao:"Camisa do Milan",
    emEstoque: false
    }
  ]
};


    const productList =
document.getElementById("product-list");

const productDetails =
document.getElementById("product-details");

const searchInput =
document.querySelector("#search");

const categorySelect =
document.querySelector("#category");

const btnRender =
document.querySelector("#btnRender");

function formatPrice(preco) {
  return `R$ ${preco.toFixed(2)}`;
}

function createProductCard(produto) {
  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = produto.imagem;

  const title = document.createElement("h2");
  title.textContent = produto.nome;

  const price = document.createElement("p");
  price.textContent = formatPrice(produto.preco);

  const category = document.createElement("p");
  category.textContent = produto.categoria;

  const btnDetails = document.createElement("button");
  btnDetails.textContent = "Detalhes";
  btnDetails.addEventListener("click", () => {
    showProductDetails(produto);
  });

  const btnHighlight = document.createElement("button");
  btnHighlight.textContent = "Destacar";
  btnHighlight.addEventListener("click", () => {
    card.classList.toggle("highlight");
  });

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(price);
  card.appendChild(category);
  card.appendChild(btnDetails);
  card.appendChild(btnHighlight);

  return card;
}

function renderProducts(produtos) {
  if (!produtos) return;

  productList.innerHTML = "";

  produtos.forEach(produto => {
    const card = createProductCard(produto);
    productList.appendChild(card);
  });
}

function renderCategories() {
  if (!data || !data.produtos) return;

  const categorias = [
    ...new Set(data.produtos.map(produto => produto.categoria))
  ];

  categorySelect.innerHTML = '<option value="Todas">Todas</option>';

  categorias.forEach(categoria => {
    const option = document.createElement("option");
    option.value = categoria;
    option.textContent = categoria;
    categorySelect.appendChild(option);
  });
}

function showProductDetails(produto) {
  productDetails.innerHTML = `
    <h2>${produto.nome}</h2>

    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>

    <p><strong>Categoria:</strong> ${produto.categoria}</p>

    <p><strong>Descrição:</strong> ${produto.descricao}</p>

    <p><strong>Estoque:</strong>
      ${produto.emEstoque ? "Disponível" : "Indisponível"}
    </p>
  `;
}

function filterProducts() {
  if (!data || !data.produtos) return [];

  const texto = searchInput.value.toLowerCase();
  const categoria = categorySelect.value;

  return data.produtos.filter(produto => {
    const matchTexto =
      produto.nome.toLowerCase().includes(texto);

    const matchCategoria =
      categoria === "Todas" ||
      produto.categoria === categoria;

    return matchTexto && matchCategoria;
  });
}

searchInput.addEventListener("input", () => {
  renderProducts(filterProducts());
});

categorySelect.addEventListener("change", () => {
  renderProducts(filterProducts());
});

btnRender.addEventListener("click", () => {
  renderProducts(filterProducts());
});

renderCategories();
renderProducts(data.produtos);

console.log("Numeração:");

document.querySelectorAll(".card").forEach((card,i)=>
{
  console.log(i+1);
});
  