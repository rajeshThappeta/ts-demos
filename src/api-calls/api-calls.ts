//Get data from  the API "https://jsonplaceholder.typicode.com/posts" & display in table

//Create Post type(This API returns array of post objects where
// each post obj has id,userId,title,body props)
type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

//Function to make API req and return Promise<Posts[]>
const getPosts = async (): Promise<Post[]> => {
  let res = await fetch("https://jsonplaceholder.typicode.com/posts");
  let posts: Post[] = await res.json();
  return posts;
};

//Display Posts in a Table
let tbody = document.querySelector("tbody") as HTMLTableSectionElement;

const printPostsTable = async () => {
  //get posts from Promise<Post[]> returned bu getPosts()
  let postsList: Post[] = await getPosts();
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

printPostsTable()
