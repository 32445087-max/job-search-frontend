import Home from "./pages/Home"
import NewJob from "./pages/NewJob"
import {BrowserRouter,Routes,Route} from "react-router-dom"
// import { useState } from "react";

export type Job = {
  id:number;
  title:string;
  category:string;
  salary:number;
}

const App = () => {
  // const [jobs,setJobs] = useState<Job[]>([]);
  return(
    <>
    <BrowserRouter>
    <Routes>
      {/* <Route path="/NewJob" element={<NewJob setJobs={setJobs}/>}></Route>? */}
      <Route path="/NewJob" element={<NewJob />} />
      {/* <Route path="/" element={<Home contentsJobs={jobs} />}></Route> */}
      <Route path="/" element={<Home />} />
    </Routes>
    </BrowserRouter>
    </>
  );
};

export default App;

