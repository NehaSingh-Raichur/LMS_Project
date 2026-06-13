import React,{useState} from "react";
import axios from "axios";

function Register(){

const [form,setForm]=useState({
name:"",
email:"",
password:"",
role:"student"
});

const handleSubmit=async(e)=>{
e.preventDefault();
console.log("FORM DATA:", JSON.stringify(form));
await axios.post(
"http://localhost:5000/api/auth/register",
form
);

alert("Registered Successfully");
};

return(
<form onSubmit={handleSubmit}>
<h2>Register</h2>

<input
placeholder="Name"
onChange={(e)=>
setForm({...form,name:e.target.value})
}
/>

<input
placeholder="Email"
onChange={(e)=>
setForm({...form,email:e.target.value})
}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>
setForm({...form,password:e.target.value})
}
/>

<select
  value={form.role}
  onChange={(e) =>
    setForm({
      ...form,
      role: e.target.value
    })
  }
>
  <option value="student">Student</option>
  <option value="instructor">Instructor</option>
</select>

<button>Register</button>
</form>
);
}

export default Register;