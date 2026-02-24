let natureData = [
  {
    id: 1,
    name: "Mountain",
    image: "https://media.timeout.com/images/106150176/1920/1440/image.webp",
    about: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos reiciendis corrupti alias saepe nihil quis, ratione ipsam nesciunt deserunt animi. Deleniti corporis necessitatibus, nemo velit vitae dolor. Aperiam, magnam dolor."
  },
  {
    id: 2,
    name: "Forest",
    image: "https://onetreeplanted.org/cdn/shop/articles/Healthy_Forest_520x500_cf5376c9-8ccb-4b9d-919f-802cf1758b3c_2000x.jpg?v=1734541188",
    about: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos reiciendis corrupti alias saepe nihil quis, ratione ipsam nesciunt deserunt animi. Deleniti corporis necessitatibus, nemo velit vitae dolor. Aperiam, magnam dolor."
  },
  {
    id: 3,
    name: "Beach",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/17/7f/a5/big-beach.jpg?w=1400&h=-1&s=1",
    about: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos reiciendis corrupti alias saepe nihil quis, ratione ipsam nesciunt deserunt animi. Deleniti corporis necessitatibus, nemo velit vitae dolor. Aperiam, magnam dolor."
  }
];
function search(){

 let refElem=document.getElementById("ref");
 let cards="";
 
 for(let place of natureData){
 cards+=`
        <div class="card1">
            <img src=${place.image} class="imga">
            <h1>${place.name}</h1>
            <p>${place.about}</p>
            <button style="background-color: black; color: white;">Read More</button>
        </div>
   

    `
 }

 refElem.innerHTML=cards;

}