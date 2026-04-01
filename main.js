let products = [
  {
    img: "./images/1.jpg",
    title: "2020 BMW 330 M PAKET",
    price: 48600,
    currency: "₾",
    description:
      "იყიდება სასწრაფოდ.მანქანა არის 100% ქარხნული საღებავით .არანაირი ჩანაძირი და ნავარიები.მაჰეიმის აუქციონზე ნაყიდი.",
  },
  {
    img: "./images/2.jpg",
    title: "2023 Mercedes-Benz EQB 300",
    price: 69960,
    currency: "₾",
    description:
      "Mercedes-Benz EQB (VIN W1N9M0CBXPN055182). Premium electric SUV in excellent condition. Equipped with panoramic roof, power seats, heated seats, wireless phone charging, digital cockpit and advanced driver assistance systems. Driving range up to 400 km. Great combination of comfort, technology and efficiency.",
  },
  {
    img: "./images/3.jpg",
    title: "1987 Jeep Cherokee",
    price: 11340,
    currency: "₾",
    description: "მანკანა არის კარგ მდგომარეობაში",
  },
  {
    img: "./images/4.jpg",
    title: "2014 Mazda CX-5",
    price: 9850,
    currency: "₾",
    description:
      "ქირავდება Mazda Cx-5 დღიურად 100 ლარად. ავტომობილი დაზღვეულია 100%. Mazda Cx-5 FOR RENT 100 GEL IN A DAY. Прокат/аренда автомобилей Mazda Cx-5 в день 100 Лари Call: +995 593 777 444 прокат автомобилей. Требуется, только водительские права и паспорт водителья. Все автомобили и пасажири застрахованы.",
  },
  {
    img: "./images/6.jpg",
    title: "2024 Subaru Outback",
    price: 39960,
    currency: "₾",
    description:
      "საუკეთესო მდგომარეობაშია ყველანაირად.ახალი მანქანაა არაფრის შეკეთება არჭირდება.სადაც გინდათ როგორც გინდათ ვისთანაც გინდათ შეამოწმეთ.პრემიუმ კომპლექტაცით.",
  },
  {
    img: "./images/7.jpg",
    title: "2015 Mercedes-Benz S 63 AMG",
    price: 121490,
    currency: "₾",
    description:
      "საუკეთესო მდგომარეობაშია ყველანაირად.ახალი მანქანაა არაფრის შეკეთება არჭირდება.სადაც გინდათ როგორც გინდათ ვისთანაც გინდათ შეამოწმეთ.პრემიუმ კომპლექტაცით.",
  },
  {
    img: "./images/8.avif",
    title: "2023 BMW X5 xDrive40i",
    price: 43480,
    currency: "₾",
    description:
      "2023     BMW   X5    (G05) M package     ავტომობილი  დაზღვეულია სრული პაკეტით ალდაგში. ქირავდება როგორც მძღოლით ასევე მის გარეშე.   ფასი დამოკიდებულია დღეების რაოდენობაზე.",
  },
  {
    img: "./images/9.jpg",
    title: "2014 Mercedes-Benz GL 500",
    price: 41850,
    currency: "₾",
    description:
      "-თბილისის მერსედეს ცენტრის მანქანა-სერვისი მხოლოდ ცემტრში ისტორრით -435 ცხენის ძალა -სრული კომპლეკტაცია -21იანი AMG დისკები ახალი საბურავებით  -იდეალურ მდგომარეობაში",
  },
  {
    img: "./images/10.jpg",
    title: "2014 Fiat 500L",
    price: 12150,
    currency: "₾",
    description: "იყიდება FIAT 500L Trekking მანქანა კარგ მდგომარეობაში.",
  },
];

function showProducts(products) {
  //   let cardContainer = document.getElementById("cardContainer");
  let cardContainer = document.querySelector("body main #cardContainer");
  cardContainer.innerHTML = ``;
  products.forEach((e) => {
    cardContainer.innerHTML += `
    <div class="card">
          <div style="background-image: url(${e.img});" class="top"></div>
          <div class="bottom">
            <div class="title-and-price">
              <h3>${e.title}</h3>
              <div class="price">
                <span>${e.price}</span>
                <span>₾</span>
              </div>
            </div>
            <p>
              ${e.description}
            </p>
            <button>View more</button>
          </div>
        </div>
    `;
  });
}

function changeFilterPrice(price, value) {
  if (value == "fromRange") {
    let input = document.querySelector(
      "main .fillter-by-price .price-from #fromInput",
    );
    input.value = price;
  } else if (value == "toRange") {
    let input = document.querySelector(
      "main .fillter-by-price .price-to #toInput",
    );
    input.value = price;
  } else if (value == "fromInput") {
    let input = document.querySelector(
      "main .fillter-by-price .price-from #fromRange",
    );
    input.value = price;
  } else if ((value = "toInput")) {
    let input = document.querySelector(
      "main .fillter-by-price .price-from #toInput",
    );
    input.value = price;
  }

  console.log(price);
}


function sorting(value) {
  let sortedProducts;
  if (value == "inc") {
    sortedProducts = products.sort((x, y) => x.price - y.price);
  } else if ((value = "dec")) {
    sortedProducts = products.sort((x, y) => y.price - x.price);
  }

  if (sortedProducts) {
    showProducts(sortedProducts);
  }
}

function main() {
  showProducts(products);
}

main();
