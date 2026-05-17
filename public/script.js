const data = {

  produtos: [

    {
      id: 1,
      nome: "Pyramids",
      artista: "Frank Ocean",
      preco: 149.90,
      categoria: "R&B",
      imagem: "images/pyramids.jpg",
      descricao: "Vinil premium inspirado em Pyramids.",
      emEstoque: true
    },

    {
      id: 2,
      nome: "Bring Me To Life",
      artista: "Evanescence",
      preco: 129.90,
      categoria: "Rock",
      imagem: "images/bringmetolife.jpg",
      descricao: "Edição especial do clássico Bring Me To Life.",
      emEstoque: true
    },

    {
      id: 3,
      nome: "Como Tudo Deve Ser",
      artista: "Charlie Brown Jr.",
      preco: 119.90,
      categoria: "Rock",
      imagem: "images/comotudodeveser.jpg",
      descricao: "Vinil nacional inspirado no CBJR.",
      emEstoque: true
    },

    {
      id: 4,
      nome: "Talvez Você Precise de Mim",
      artista: "Veigh",
      preco: 139.90,
      categoria: "Trap",
      imagem: "images/talvezvoceprecisedemim.jpg",
      descricao: "Vinil deluxe inspirado em Veigh.",
      emEstoque: true
    },

    {
      id: 5,
      nome: "Tudo Vai Dar Certo",
      artista: "Natiruts",
      preco: 109.90,
      categoria: "Reggae",
      imagem: "images/tudovaidarcerto.jpg",
      descricao: "Edição reggae collection.",
      emEstoque: false
    },

    {
      id: 6,
      nome: "Pelejei",
      artista: "Marina Sena",
      preco: 124.90,
      categoria: "MPB",
      imagem: "images/pelejei.jpg",
      descricao: "Vinil exclusivo inspirado em Marina Sena.",
      emEstoque: true
    },

    {
      id: 7,
      nome: "Why'd You Only Call Me When You're High?",
      artista: "Arctic Monkeys",
      preco: 159.90,
      categoria: "Indie",
      imagem: "images/whydyouonlycallme.jpg",
      descricao: "Vinil aesthetic Arctic Monkeys edition.",
      emEstoque: true
    },

    {
      id: 8,
      nome: "Pink + White",
      artista: "Frank Ocean",
      preco: 144.90,
      categoria: "R&B",
      imagem: "images/pinkwhite.jpg",
      descricao: "Edição limitada Pink + White.",
      emEstoque: true
    },

    {
      id: 9,
      nome: "Unforgettable",
      artista: "French Montana",
      preco: 114.90,
      categoria: "Hip-Hop",
      imagem: "images/unforgettable.jpg",
      descricao: "Coleção especial Unforgettable.",
      emEstoque: false
    },

    {
      id: 10,
      nome: "Flatline",
      artista: "Justin Bieber",
      preco: 134.90,
      categoria: "Pop",
      imagem: "images/flatline.jpg",
      descricao: "Coleção especial Flatline edition.",
      emEstoque: true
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

function formatPrice(preco){

  return preco.toLocaleString(
    "pt-BR",
    {
      style:"currency",
      currency:"BRL"
    }
  );

}

function createProductCard(produto){

  const card =
  document.createElement("div");

  card.classList.add("card");

  card.setAttribute(
    "data-id",
    produto.id
  );

  card.style.border =
  "1px solid #333";

  const image =
  document.createElement("img");

  image.setAttribute(
    "src",
    produto.imagem
  );

  const title =
  document.createElement("h2");

  title.innerText =
  produto.nome;

  const artist =
  document.createElement("p");

  artist.innerText =
  "Artista: " + produto.artista;

  const price =
  document.createElement("p");

  price.innerText =
  formatPrice(produto.preco);

  const category =
  document.createElement("p");

  category.innerText =
  "Categoria: " + produto.categoria;

  const btnDetails =
  document.createElement("button");

  btnDetails.innerText =
  "Ver detalhes";

  const btnFavorite =
  document.createElement("button");

  btnFavorite.innerText =
  "Favoritar";

  const btnBuy =
  document.createElement("button");

  btnBuy.innerText =
  "Comprar";

  btnBuy.classList.add(
    "buy-btn"
  );

  btnDetails.addEventListener(
    "click",
    () => {

      showProductDetails(produto);

    }
  );

  btnFavorite.addEventListener(
    "click",
    () => {

      card.classList.toggle(
        "highlight"
      );

    }
  );

  btnBuy.addEventListener(
    "click",
    () => {

      alert(
        `Vinil "${produto.nome}" adicionado ao carrinho`
      );

    }
  );

  card.appendChild(image);

  card.appendChild(title);

  card.appendChild(artist);

  card.appendChild(price);

  card.appendChild(category);

  const buttonContainer =
  document.createElement("div");

  buttonContainer.classList.add(
    "button-container"
  );

  buttonContainer.appendChild(
    btnDetails
  );

  buttonContainer.appendChild(
    btnFavorite
  );

  buttonContainer.appendChild(
    btnBuy
  );

  card.appendChild(
    buttonContainer
  );

  return card;

}

function renderProducts(produtos){

  productList.innerHTML = "";

  produtos.forEach(produto => {

    const card =
    createProductCard(produto);

    productList.appendChild(card);

  });

  const allCards =
  document.querySelectorAll(".card");

  allCards.forEach(card => {

    console.log(
      "Card ID:",
      card.getAttribute("data-id")
    );

  });

}

function renderCategories(){

  const categorias = [

    "Todas",

    ...new Set(

      data.produtos.map(
        produto =>
        produto.categoria
      )

    )

  ];

  categorySelect.innerHTML = "";

  categorias.forEach(categoria => {

    const option =
    document.createElement("option");

    option.value = categoria;

    option.innerText = categoria;

    categorySelect.appendChild(option);

  });

}

function showProductDetails(produto){

  productDetails.innerHTML = `

    <h2>
      ${produto.nome}
    </h2>

    <img
      src="${produto.imagem}"
      width="250"
    >

    <p>
      <strong>Artista:</strong>
      ${produto.artista}
    </p>

    <p>
      <strong>Preço:</strong>
      ${formatPrice(produto.preco)}
    </p>

    <p>
      <strong>Categoria:</strong>
      ${produto.categoria}
    </p>

    <p>
      <strong>Status:</strong>

      ${
        produto.emEstoque
        ? "Disponível"
        : "Indisponível"
      }
    </p>

    <p>
      <strong>Descrição:</strong>
      ${produto.descricao}
    </p>

  `;

}

function filterProducts(){

  const searchText =
  searchInput.value.toLowerCase();

  const selectedCategory =
  categorySelect.value;

  return data.produtos.filter(produto => {

    const matchName =

      produto.nome
      .toLowerCase()
      .includes(searchText);

    const matchCategory =

      selectedCategory === "Todas"

      ||

      produto.categoria
      === selectedCategory;

    return (
      matchName &&
      matchCategory
    );

  });

}

searchInput.addEventListener(
  "input",
  () => {

    renderProducts(
      filterProducts()
    );

  }
);

categorySelect.addEventListener(
  "change",
  () => {

    renderProducts(
      filterProducts()
    );

  }
);

btnRender.addEventListener(
  "click",
  () => {

    renderProducts(
      filterProducts()
    );

  }
);

renderCategories();

renderProducts(data.produtos);