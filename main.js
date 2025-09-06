function displayOrderSummary() {
  var form = document.forms["order-form"];
  var name = form["name"].value;
  var selectedDrink = form.querySelector('input[name="radio-group"]:checked');
  var selectedExtras = form.querySelectorAll(
    'input[name="checkbox-group"]:checked'
  );

  // call formatExtrasString() to build string of selected extras and format it for use in HTML doc
  var extrasString = formatExtrasString(selectedExtras);

  // call calculateTotal() to grab data-price attribute from each selected item and add it together
  var totalPrice = calculateTotal(selectedDrink, selectedExtras);

  // call function embedSummaryHTML() to display the summary using innerHTML
  embedSummaryHTML(name, selectedDrink, extrasString, totalPrice);
}

// function to embed the HTML code within the empty <p> tag in index.html
function embedSummaryHTML(name, selectedDrink, extrasString, totalPrice) {
  var summaryParagraph = document.getElementById("summary-paragraph");

  summaryParagraph.innerHTML = `
  <h3>Order Summary</h3>
  <ul id='results-list'>
    <li>Name: ${name} </li>
    <li>Drink: ${selectedDrink.value}</li>
    <li>Extras: ${extrasString}</li>
    <li>Total Price: $${totalPrice}</li>
  </ul>
  `;
  resultsList = document.getElementById("results-list");
  resultsList.style.listStyleType = "none";
  resultsList.style.backgroundColor = "lightcoral";
}

// function to calculate the total based on the custom "data-price" attribute used in index.html
function calculateTotal(drink, extras) {
  console.log(drink.getAttribute("data-price"));
  console.log(extras);

  var drinkPrice = parseFloat(drink.getAttribute("data-price"));

  var extrasPrice = 0;
  for (var i = 0; i < extras.length; i++) {
    extrasPrice += parseFloat(extras[i].getAttribute("data-price"));
    console.log(
      "extras[i]: " + parseFloat(extras[i].getAttribute("data-price"))
    );
  }
  return drinkPrice + extrasPrice;
}

// function to format the selected extras string for use in HTML doc (order summary)
function formatExtrasString(extras) {
  var formattedString = "";
  extras.forEach((extra) => {
    if (extra === extras[extras.length - 1])
      formattedString += `${extra.value}`;
    else formattedString += `${extra.value}, `;
  });
  return formattedString;
}
