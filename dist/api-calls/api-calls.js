//Get data from  the API "https://jsonplaceholder.typicode.com/posts" & display in table
//Function to make API req and return Promise<Posts[]>
const getPosts = async () => {
    let res = await fetch("https://jsonplaceholder.typicode.com/posts");
    let posts = await res.json();
    return posts;
};
//Display Posts in a Table
let tbody = document.querySelector("tbody");
const printPostsTable = async () => {
    //get posts from Promise<Post[]> returned bu getPosts()
    let postsList = await getPosts();
    //create tr elements dynamically
    for (let postObj of postsList) {
        tbody.innerHTML += `<tr>
        <td>${postObj.id}</td>
         <td>${postObj.userId}</td>
          <td>${postObj.title}</td>
           <td>${postObj.body}</td>
    </tr>`;
    }
};
printPostsTable();
export {};
