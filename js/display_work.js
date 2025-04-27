// const workContainer = document.getElementById("work-container");
// const items = await getItems();

// console.log(workContainer)

// var containerContent = "";

// items.forEach(item => {
//     containerContent += 
//                 `<div class="col-md-4 text-center animate-box fadeInUp animated-fast">
// 					<a class="work" href="portfolio_detail.html?id=${item.id}">
// 						<div class="work-grid" style="background-image:url(${item.img}); background-size: contain;">
// 							<div class="inner">
// 								<div class="desc">
// 									<h3>${item.title}</h3>
// 									<span class="cat">${item.subtitle}</span>
// 								</div>
// 							</div>
// 						</div>
// 					</a>
// 				</div>`
// });

// // workContainer.innerHTML = containerContent;
// console.log(workContainer)

// async function getItems(){
//     let items = {};

//     await fetch('js/portfolio_items.json')
//         .then(response => response.json())
//         .then(data => {
//             items = data;
//         })
//         .catch(error => console.error('Error loading items:', error));
    
//     return items.items;
// }