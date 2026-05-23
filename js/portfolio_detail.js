async function getItems(){
    let items = {};

    await fetch('js/portfolio_items.json')
        .then(response => response.json())
        .then(data => {
            items = data;
        })
        .catch(error => console.error('Error loading items:', error));
    
    return items.items;
}

const items = await getItems();
let params = new URLSearchParams(location.search);
let itemId = params.get('id');

if(itemId == null){
    itemId = 1;
}

let item = items.find(obj => obj.id == itemId);

const titleElement = document.getElementById('item-title');
const sizeElement = document.getElementById('item-size');
const subtitleElement = document.getElementById('item-subtitle');
const imageElement = document.getElementById('item-img');

titleElement.innerHTML = item.title;
subtitleElement.innerHTML = item.subtitle;
item.img = item.img.replace(/(\.[\w\d]+)$/, '_HIGH$1').replace("images/", "images/high/");
imageElement.src = item.img;

if(item.size){
    sizeElement.innerHTML = "<p>Afmeting: "+ item.size +"</p>"
}

const nextButton = document.getElementById('next-button');
const previousButton = document.getElementById('previous-button');

if(itemId != 1){
    previousButton.style.visibility = 'visible';
    previousButton.setAttribute('href', 'portfolio_detail.html?id='+ (parseInt(itemId) - 1));
}

if(items.length != 1 && itemId != items.length){
    nextButton.style.visibility = 'visible';
    nextButton.setAttribute('href', 'portfolio_detail.html?id='+ (parseInt(itemId) + 1));
}

