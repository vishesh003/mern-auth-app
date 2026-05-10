import fetch from "node-fetch";

// Modify fetchUser to RETURN user instead of logging
async function fetchUser() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const user = await response.json();
        return user; // ✅ return instead of console.log
    } catch (err) {
        console.error("Error:", err);
    }
}

// Modify fetchPosts to RETURN posts instead of logging
async function fetchPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");
        const posts = await response.json();
        return posts; // ✅ return instead of console.log
    } catch (error) {
        console.error(error);
    }
}

// Now write fetchAll using Promise.all
async function fetchAll() {
    try {
        const [user, posts] = await Promise.all([
            fetchUser(),
            fetchPosts()
        ]);

        console.log(user.name);
        console.log(user.email);
        console.log(posts.length);
        posts.forEach(post => {
            console.log(post.title);
            
        });

        // YOUR JOB — log these:
        // 1. user name and email
        // 2. total number of posts
        // 3. title of each post

    } catch (err) {
        console.error(err);
    }
}

fetchAll();