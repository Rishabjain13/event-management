import { Link } from "react-router-dom";

function Home(){

return(

<div className="min-h-screen bg-gray-50">

<div className="max-w-6xl mx-auto px-6 py-24 text-center">

<h1 className="text-5xl font-bold text-gray-800">
Discover Amazing Events
</h1>

<p className="text-gray-600 mt-6 text-lg">
Find concerts, tech conferences and meetups happening near you.
</p>

<Link
to="/events"
className="inline-block mt-8 bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-700"
>
Browse Events
</Link>

</div>

</div>

);

}

export default Home;