import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'
const supabase_url = "https://kwvtaaygfacpncfrfvqn.supabase.co"
const publishable_key = "sb_publishable_4fGo9qvqoIsD0nTwkTf_BQ_2XXhbMCT"

const supabase = createClient(supabase_url, publishable_key)


async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please fill Email and Password!");
        return;
    }

    // Simple password length check
    if (password.length < 8) {
        alert("Password must be at least 8 characters!");
        return;
    }
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: 'example@email.com',
            password: 'example-password',
          })
    } catch (error) {
        console.log(error);
    }

    alert("Successfully Login\nYou can now upload posts!");
    window.location.href = "post.html";   // Make sure your post file is named post.html
}
window.login=login
