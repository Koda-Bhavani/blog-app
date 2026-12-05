function createBlog(){
  let title = document.getElementById("blogTitle").value;
  let content = document.getElementById("blogContent").value;
  if(!title || !content){ alert("Title & Content pettu!"); return; }
  let blogs = JSON.parse(localStorage.getItem("blogs") || "[]");
  blogs.push({title: title, content: content});
  localStorage.setItem("blogs", JSON.stringify(blogs));
  alert("Blog Published! 🎉");
  window.location.href = "index.html";
}

let list = document.getElementById("blogList");
if(list){
  let blogs = JSON.parse(localStorage.getItem("blogs") || "[]");
  if(blogs.length === 0){
    list.innerHTML = "<p style='text-align:center'>No blogs yet. Create one!</p>";
  } else {
    list.innerHTML = "";
    blogs.reverse().forEach(b => {
      list.innerHTML += `<div class="card"><h3>${b.title}</h3><p style="white-space:pre-line">${b.content}</p></div>`;
    });
  }
}