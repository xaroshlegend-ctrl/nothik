let fastFood = [
  {
    categories: [
      {
        categoriyName: 'Salads',
        categoriyImage: 'https://simple-veganista.com/wp-content/uploads/2012/09/healthy-chopped-vegetable-salad-recipe-3.jpg',
        categoriyPrice: 8
      },
      {
        categoriyName: 'Pizza',
        categoriyImage: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Pizza-3007395.jpg',
        categoriyPrice: 18
      },
      {
        categoriyName: 'Burger',
        categoriyImage: 'https://www.foodandwine.com/thmb/XE8ubzwObCIgMw7qJ9CsqUZocNM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg',
        categoriyPrice: 12
      },
      {
        categoriyName: 'Drinks',
        categoriyImage: 'https://mestredosdrinks.com/en/wp-content/uploads/2025/08/drinks-everything-drink-lovers-need-to-know-to-make-flavorful-cocktails.jpg',
        categoriyPrice: 4
      }
    ],
    products: [
      {
        productName: 'Salad',
        rating: 5.9,
        description: 'Made with juicy beef burger, cheese...',
        price: 9.20,
        poster: 'https://images.immediate.co.uk/production/volatile/sites/30/2014/05/Epic-summer-salad-hub-2646e6e.jpg',
        discountInPercentage: 30
      },
      {
        productName: 'Burger',
        rating: 7.5,
        description: 'Made with juicy beef burger, cheese...',
        price: 10.70,
        poster: 'https://images.themodernproper.com/production/posts/2016/ClassicCheeseBurger_9.jpg?w=1200&h=1200&q=60&fm=jpg&fit=crop',
        discountInPercentage: 10
      },
      {
        productName: 'Potato',
        rating: 5.7,
        description: 'Made with juicy beef burger, cheese...',
        price: 9.40,
        poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbu5PprtD9AsKd4VFjLaVhcpFEsplSqYUSgQndS4iFxA&s',
        discountInPercentage: 15
      },
      {
        productName: 'Potato',
        rating: 4.8,
        description: 'Made with juicy beef burger, cheese...',
        price: 8.50,
        poster: 'https://www.dinneratthezoo.com/wp-content/uploads/2019/12/homemade-french-fries-5.jpg',
        discountInPercentage: 15
      },
      {
        productName: 'Salad',
        rating: 7.8,
        description: 'Made with juicy beef burger, cheese...',
        price: 9.20,
        poster: 'https://images.immediate.co.uk/production/volatile/sites/30/2014/05/Epic-summer-salad-hub-2646e6e.jpg',
        discountInPercentage: 30
      }
    ]
  }
];

var data = fastFood[0];

var categoriesDiv = document.getElementById("categories");
var productsDiv = document.getElementById("products");


for (var i = 0; i < data.categories.length; i++) {
  var c = data.categories[i];

  categoriesDiv.insertAdjacentHTML("beforeend", `
    <div class="category-card" style="background-image:url('${c.categoriyImage}')">
      <div class="category-overlay">
        <div class="category-name">${c.categoriyName}</div>
        <div class="category-price">From $${c.categoriyPrice}</div>
        <button class="order-btn">Order Now</button>
      </div>
    </div>
  `);
}


for (var i = 0; i < data.products.length; i++) {
  var p = data.products[i];

  var discountMoney = p.price * p.discountInPercentage / 100;
  var newPrice = p.price - discountMoney;

  productsDiv.insertAdjacentHTML("beforeend", `
    <div class="product-card">
      <div class="discount">${p.discountInPercentage}%</div>

      <img src="${p.poster}" class="product-img">

      <div class="product-info">
        <div class="rating">★ ${p.rating}</div>
        <div class="product-title">${p.productName}</div>
        <div class="desc">${p.description}</div>

        <div class="price">
          <span class="new-price">$${newPrice.toFixed(2)}</span>
          <span class="old-price">$${p.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  `);
}
