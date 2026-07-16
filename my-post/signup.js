import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'
const supabase_url = "https://kwvtaaygfacpncfrfvqn.supabase.co"
const publishable_key = "sb_publishable_4fGo9qvqoIsD0nTwkTf_BQ_2XXhbMCT"

const supabase = createClient(supabase_url, publishable_key)

async function  signup(){
    console.log("clicked");
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    // Simple password validation
    if (password.length < 8 || password.length > 20) {
        alert("Password must be 8-20 characters long!");
        return;
    }

    function google(){
      
    }
    const { data, error } = await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: {
    redirectTo: 'http://127.0.0.1:5501/my-post/post.html'

  }

})
window.post.js=post.js
  try {
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
       
      })
      console.log(data);
      if(error){
 console.log(error);
      }
    
  } catch (error) {
    console.log(error)
  }
    alert("Sign Up Successfully!");

    window.location.href = "login.html";
}
window.signup=signup


