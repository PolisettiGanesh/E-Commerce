// import Navbar from "./components/Navbar.jsx";
// import Signin from "./pages/signin/Signin.jsx";
// import Signup from "./pages/signup/Signup.jsx";

// function App() {
//   return (
//     <>
//       {/* <div className="container mt-4 bg-danger">
//           <h1 className="text-white text-center ">ShopSphere App Started</h1>;
//       </div>
//       <div className="container-fluid mt-2 bg-dark">
//           <h1 className="text-secondary text-center">Full width</h1>
//       </div>

//       <div className="container mt-4 bg-primary text-white p-2">
//         <div className="row ">
//               <div className="col-4 border border-1 p-4 offset-4">
//                      centered div
//               </div>
//         </div>

//       </div> */}
//       {/* <Signin/>
//       <hr />
//       <Signup/> */}




//       <Navbar/>
//     </>
//   );
// }

// export default App;



import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* <Route path="/" element={<h1 className="text-primary text-center mt-4">Shop Page</h1>} /> */}
        <Route path="/men" element={<h1 className="text-primary text-center mt-4">Men Page</h1>} />
        <Route path="/women" element={<h1 className="text-primary text-center mt-4">Women Page</h1>} />
        <Route path="/kids" element={<h1 className="text-primary text-center mt-4">Kids Page</h1>} />
      </Routes>
      <Hero/>
    </Router>

  );
}

export default App;
