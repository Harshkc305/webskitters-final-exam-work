
import axiosInstance from "../Helper/Helper"
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"


const initialState={
    status:"",
    isInRegistration:false,
    isVerified:false,
    isLoggedIn:false,
    
    redirectVerify:null,
    redirectLogin:null,
    redirectHome:null,

    
}

export const register=createAsyncThunk(
    "register",
    async (formData)=>{
        let res=await axiosInstance.post("/register",formData)
        
        return res.data
    }
)



export const verifyemail = createAsyncThunk(
  "verifyemail",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/verify-email", formData)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response.data.message)
    }
  }
)

export const login=createAsyncThunk(
    "login",
    async(formData)=>{
        let res=await axiosInstance.post("/login",formData)
        
        return res.data
    }
)








export const AuthSlice=createSlice({
    name:"auth",
    initialState,
    reducers:{

        resetRedirectLogin(state){
            state.redirectLogin = null
        },
        resetRedirectVerify(state){
            state.redirectVerify=null,
            state.isVerified=false
        },
        resetRedirectHome(state){
            state.redirectHome=null
            
        },
        checkToken(state) {
            const token = localStorage.getItem("token")
            if(token){
                state.isLoggedIn=true
            }
        },
        
        logout(state) {
            localStorage.clear()
            state.isLoggedIn = false
           
        }

    },
    extraReducers:(builder)=>{
        builder
        // register cases
        .addCase(register.pending,(state,{payload})=>{
            state.status="pending"
        })
        .addCase(register.fulfilled,(state,{payload})=>{
            state.status="success"
            localStorage.setItem("name",payload?.data?.name)
            state.isInRegistration=true
            state.redirectVerify="/verify"

        })
        .addCase(register.rejected,(state,{payload})=>{
            state.status="rejected"
        })


        // verify email cases


        .addCase(verifyemail.pending,(state,{payload})=>{
            state.status="pending"
        })
        .addCase(verifyemail.fulfilled,(state,{payload})=>{
            state.status="success"
            state.isVerified=true
            state.redirectLogin="/login"
        })
        .addCase(verifyemail.rejected,(state,{payload})=>{
            state.status="rejected"
        })
      


        .addCase(login.pending,(state,{payload})=>{
            state.status="pending"
        })
        .addCase(login.fulfilled,(state,{payload})=>{
            state.status="success"
            state.isLoggedIn=true
            state.redirectHome="/"
            
            localStorage.setItem("token",payload.token)
            localStorage.setItem("name",payload.user.name)
            
        })
        .addCase(login.rejected,(state,{payload})=>{
            state.status="rejected"
        })

      
    }
})

export const {resetRedirectHome,resetRedirectLogin,resetRedirectVerify,checkToken,logout}=AuthSlice.actions