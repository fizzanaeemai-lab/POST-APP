var supabase = window.supabase.createClient('https://kwvtaaygfacpncfrfvqn.supabase.co', 'sb_publishable_4fGo9qvqoIsD0nTwkTf_BQ_2XXhbMCT');

var cardBg = "";
let edited = false;
let idindex = null;
var postsDiv = document.getElementById("posts");


window.onload = async function () {
  loadPosts();
};


async function searchpost() {
  // e.preventdefault()
  // console.log("hello");
  let searchinput = document.getElementById("searchinput").value
  try {
    const { data, error } = await supabase
      .from('my post')
      .select()
      .or(`title.ilike.%${searchinput}%,description.ilike.%${searchinput}%`)
    if (error) {
      console.log(error)
    }

    postsDiv.innerHTML = ""
    data.forEach(post => {
      postsDiv.innerHTML += `

<div class="card mb-2">
             <div class="card-header">${post.id} ~Post</div>
             <div style="background-image:url(${post.bg_img})" class="card-body">
               <figure>
                 <blockquote class="blockquote">
                   <p>
                     ${post.title}
                   </p>
                 </blockquote>
                 <figcaption class="blockquote-footer">
                   ${post.description}
                 </figcaption>
               </figure>
             </div>
             <div class="ms-auto m-2">
             <button onclick="editPost(event,${post.id},'${post.description}','${post.title}','${post.bg_img}')" class="btn btn-success">Edit</button>
             <button onclick="deletePost(event,${post.id})" class="btn btn-danger">Delete</button>
             </div>
           </div>
   `})

    if (!data.length) {
      postsDiv.innerHTML = "No posts Found"
    }
    console.log(data)
    searchinput = " ";

  } catch (error) {
    console.log(error)
  }
}





async function loadPosts() {
  try {
    postsDiv.innerHTML = "";

    const { data, error } = await supabase
      .from('my post')
      .select("*")
      .order('id', { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    data.forEach(post => {
      renderPost(post);
    });

  } catch (error) {
    console.log(error);
  }
}


function selectImg(src) {
  cardBg = src;

  var bgImg = document.getElementsByClassName("bgImg");

  for (var i = 0; i < bgImg.length; i++) {
    bgImg[i].classList.remove("selectedImg");
  }

  event.target.classList.add("selectedImg");
}

async function post() {

  var title = document.getElementById("title");
  var description = document.getElementById("description");

  if (!title.value.trim() || !description.value.trim()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Title & Description can't be empty!"
    });
    return;
  }
  if (edited) {
    try {
      const { data, error } = await supabase
        .from('my post')
        .update({ title: title.value, description: description.value, bg_img: cardBg })
        .eq('id', idindex)
        .select()
      console.log(data);
      if (error) {
        console.log(error);
      }
      edited = false
      idindex = null

    } catch (error) {
      console.log(error);
    }
      loadPosts();


    
  }

  else {
    try {

      const { data, error } = await supabase
        .from('my post')
        .insert({
          title: title.value,
          description: description.value,
          bg_img: cardBg
        })
        .select();

      if (error) {
        console.log(error);
        return;
      }

      renderPost(data[0]);

      title.value = "";
      description.value = "";

    } catch (error) {
      console.log(error);
    }
  }
   title.value = ""
  description.value = ""
}

function renderPost(post) {

  postsDiv.innerHTML += `
  
    <div class="card mb-2" data-id="${post.id}">
    
      <div class="card-header">
        ${post.id} ~ Post
      </div>

      <div 
        class="card-body"
        style="
          background-image:url('${post.bg_img}');
          background-size:cover;
          background-position:center;
        "
      >

        <figure>
          <blockquote class="blockquote">
            <p>${post.title}</p>
          </blockquote>

          <figcaption class="blockquote-footer">
            ${post.description}
          </figcaption>
        </figure>

        <div class="text-end mt-2">

          <button
            onclick="editPost(event,${post.id},'${post.description}','${post.title}','${post.bg_img}')"
            class="btn btn-info btn-sm"
          >
            Edit
          </button>

          <button
            onclick="deletePost(${post.id})"
            class="btn btn-danger btn-sm"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  `;
}

async function deletePost(id) {

  const result = await Swal.fire({
    title: "Delete Post?",
    text: "This action cannot be undone!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Delete"
  });

  if (!result.isConfirmed) return;

  try {

    const { error } = await supabase
      .from('my post')
      .delete()
      .eq('id', id);

    if (error) {
      console.log(error);
      return;
    }

    loadPosts();

    Swal.fire({
      icon: "success",
      title: "Deleted!",
      text: "Post deleted successfully."
    });

  } catch (error) {
    console.log(error);
  }
}

async function editPost(e, id, description, title, bg_img) {

  console.log(title, description, id);
  document.getElementById("title").value = title
  document.getElementById("description").value = description
  console.log(title, description);
  var card = event.target.parentNode.parentNode.parentNode
  card.remove()
  edited = true;
  idindex = id;

}







