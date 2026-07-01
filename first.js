let posts = JSON.parse(localStorage.getItem("posts")) || [];
let comments = JSON.parse(localStorage.getItem("comments")) || [];

// INIT
document.addEventListener("DOMContentLoaded", () => {
    renderPosts();
    renderComments();
});

// CREATE POST
document.getElementById("postForm").addEventListener("submit", function(e){
    e.preventDefault();

    const post = {
        id: Date.now(),
        title: title.value,
        author: author.value,
        category: category.value,
        content: content.value,
        date: new Date().toLocaleString()
    };

    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));

    this.reset();
    renderPosts();
});

// DISPLAY POSTS
function renderPosts(){
    const container = document.getElementById("postContainer");
    container.innerHTML = "";

    posts.forEach(p => {
        container.innerHTML += `
        <div class="blog-card">
            <span class="blog-category">${p.category}</span>
            <h3>${p.title}</h3>
            <small>By ${p.author} | ${p.date}</small>
            <p>${p.content}</p>

            <button class="btn btn-danger btn-sm mt-2" onclick="deletePost(${p.id})">
                Delete
            </button>
        </div>`;
    });
}

// DELETE POST
function deletePost(id){
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
}

// COMMENTS
document.getElementById("commentForm").addEventListener("submit", function(e){
    e.preventDefault();

    const commentObj = {
        id: Date.now(),
        name: commentName.value,
        text: comment.value,
        date: new Date().toLocaleString()
    };

    comments.push(commentObj);
    localStorage.setItem("comments", JSON.stringify(comments));

    this.reset();
    renderComments();
});

// DISPLAY COMMENTS
function renderComments(){
    const container = document.getElementById("commentContainer");
    container.innerHTML = "";

    comments.forEach(c => {
        container.innerHTML += `
        <div class="comment-box">
            <strong>${c.name}</strong>
            <p>${c.text}</p>
            <small>${c.date}</small>
            <br>
            <button class="btn btn-sm btn-danger mt-2" onclick="deleteComment(${c.id})">
                Delete
            </button>
        </div>`;
    });
}

// DELETE COMMENT
function deleteComment(id){
    comments = comments.filter(c => c.id !== id);
    localStorage.setItem("comments", JSON.stringify(comments));
    renderComments();
}