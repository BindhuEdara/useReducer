import { useReducer } from "react";
import { formReducer, initialState } from "./UseReducerComponent";

function RegistartionForm() {
  const [state, dispatch] = useReducer(formReducer, initialState)
  const { step, formData, isSubmitted } = state;

  const handleChange = (e) => {
    dispatch(
      {
        type: "UPDATE_FIELD",
        field: e.target.name,
        value: e.target.value
      }
    )
  }

  if (isSubmitted) {
    return (
      <div style={{display: "flex" ,flexDirection: "column",margin: "auto", alignItems:"center", marginTop: 10}}>
       <h2>Form submitted successfully.</h2>
       <h3>Name:{formData.name}</h3>
        <h3>Email:{formData.email}</h3>
        <h3>UserName:{formData.username}</h3>
        <h3>Password:{formData.password}</h3>

        {/* <button onClick={()=> dispatch({type: "PREVIOUS_STEP"})}>Back</button> */}
      </div>
    )

  }
  return (

    <div>
      {step === 1 &&
        <div style={{width: "30%", margin: "auto", marginTop: "100px"}}>
          <input
            type="text"
            name="name"
            placeholder='enter name'
            value={formData.name}
            onChange={handleChange}
            style={{width: "100%", marginBottom: 10}}/>

          <input
            type="email"
            name="email"
            placeholder='enter email'
            value={formData.email}
            onChange={handleChange}
            style={{ width: "100%" }} />

          <br /> <br />
          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>Next</button>

        </div>
      }
      {step === 2 &&
        <div style={{width: "30%", margin: "auto", marginTop: "100px"}}>
          <input
            type="text"
            placeholder='enter username'
            name="username"
            value={formData.username}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />
          <input
            type="password"
            placeholder='enter password'
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{ width: "100%" }} />

          <br /> <br />
          <div style={{display: "flex"}}>
          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>Back</button>
            <button onClick={() => dispatch({ type: "NEXT_STEP" })}>Next</button>
            </div>
        </div>
      }

      {
        step === 3 && (
        <div style={{display: "flex" ,flexDirection: "column",margin: "auto", alignItems:"center"}}>

        <h2>Review section</h2>
        <h3>Name:{formData.name}</h3>
        <h3>Email:{formData.email}</h3>
        <h3>UserName:{formData.username}</h3>
            <h3>Password:{formData.password}</h3>
            <div style={{display:"flex"}}>
        <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>Back</button>
        <button onClick={() => dispatch({ type: "SUBMIT_FORM" })}>Submit</button>
            </div>
        </div>
        )
      }
      </div>
  )
}
export default RegistartionForm;
