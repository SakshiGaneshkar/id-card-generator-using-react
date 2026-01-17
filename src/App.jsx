import { useState} from 'react'
import './App.css'

function App() {

  const[idForm,setIdForm] = useState({
    profileImage:'https://hancockogundiyapartners.com/wp-content/uploads/2019/07/dummy-profile-pic-300x300.jpg',
    fullName:'',
    department:'',
    emailAddress:'',
    mobileNo:''
  })

 const handleChange=(e)=>{
      setIdForm({
        ...idForm,
        [e.target.name]:e.target.value
      })
 }
 const handleImageChange=(e)=>{
  const file = e.target.files[0]
  const fileURL = URL.createObjectURL(file)
  setIdForm({
    ...idForm,
    profileImage:fileURL
  })
 }
  return (
    <>
     <div className="app-container">
      <div className="box">
        <form>
          <h2>ID Card Form</h2>
          <div className="input-field">
            <label>Profile Picture</label>
            <input type='file' onChange={(e)=>handleImageChange(e)} accept='image/*'/>
            </div>
            <div className="input-field">
            <label>Fullname</label>
            <input name='fullName' onChange={(e)=>handleChange(e)} type='text'/>
            </div>
             <div className="input-field">
            <label>Department</label>
            <select name='department' onChange={(e)=>handleChange(e)}>
              <option value=''>SELECT</option>
              <option value='ENTC'>ENTC</option>
              <option value='AI & DS'>AI & DS</option>
              <option value='CSE'>CSE</option>
              <option value='IT'>IT</option>
              <option value='MECH'>MECH</option>
            </select>
            </div>
            <div className="input-field">
              <label>Email Address</label>
              <input name='emailAddress' onChange={(e)=>handleChange(e)} type='email'/>
            </div>
            <div className="input-field">
              <label>Mobile No</label>
              <input name='mobileNo' onChange={(e)=>handleChange(e)} type='number'/>
            </div>
            <button type='submit'>Generate ID Card</button>
        </form>
        <div className="id-card">
                <h2>ID Card</h2>
                <div className="id-box">
                  <div className="company-title">
                    <h3>LeadSoft Placement Academy</h3>
                  </div>
                  <img src={idForm.profileImage}/>
                  <div className="data">
                    <div className="field">
                      <label>Fullname : </label>
                      <p>{idForm.fullName}</p>
                    </div>
                    <div className="field">
                      <label>Department : </label>
                      <p>{idForm.department}</p>
                    </div>
                    <div className="field">
                      <label>Email Address : </label>
                      <p>{idForm.emailAddress}</p>
                    </div>
                    <div className="field">
                      <label>Mobile No : </label>
                      <p>{idForm.mobileNo}</p>
                    </div>
                  </div>
                  <div className="footer">
                    <p>&copy; 2020 - {new Date().getFullYear()}</p>
                  </div>
                </div>
        </div>
      </div>
     </div>
    
    </>
  )
}


export default App