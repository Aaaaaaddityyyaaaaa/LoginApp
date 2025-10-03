import { Form, useActionData } from "react-router";

export async function action({request})
{
  const formData = await request.formData()  ;
   const res = await fetch("http://localhost:5000/api/people/login",
    {method:"POST" , 
      headers:{"Content-Type" :"application/json" },
      body:JSON.stringify({username:formData.get("username") ,password:formData.get("password")})})
      
    return res.json();
  
}
export default function Signin()
{
  const data = useActionData();
  console.log(data)
  return <Form  method="post" className="sign-in">
    <h1>LogIn</h1>
    <div className="user-area"> 
    <label htmlFor="username">UserName</label>
    <input name = "username" type="email" placeholder="B@B.com" ></input>
    </div>
    
    <div className="password-area">
    <label htmlFor="password">password</label>
    <input name = "password" type="password" ></input>
    </div>
    <button className="signin-btn" type="submit">LogIn</button>

  </Form>
}