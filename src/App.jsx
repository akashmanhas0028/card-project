import Card from "./Components/Card";

const App = () => {
 const jobOpenings = [
  {
    brandLogo: "https://cdn.simpleicons.org/google",
    companyName: "Google",
    datePosted: "5 days ago",
    jobTitle: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "2 days ago",
    jobTitle: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/meta",
    companyName: "Meta",
    datePosted: "1 week ago",
    jobTitle: "React Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/apple",
    companyName: "Apple",
    datePosted: "3 days ago",
    jobTitle: "UI Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/netflix",
    companyName: "Netflix",
    datePosted: "6 days ago",
    jobTitle: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Delhi, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    jobTitle: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png",
    companyName: "Adobe",
    datePosted: "8 days ago",
    jobTitle: "JavaScript Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/uber",
    companyName: "Uber",
    datePosted: "2 weeks ago",
    jobTitle: "Frontend Developer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$48/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/airbnb",
    companyName: "Airbnb",
    datePosted: "10 days ago",
    jobTitle: "UI/UX Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$68/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/x",
    companyName: "Twitter (X)",
    datePosted: "7 days ago",
    jobTitle: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hr",
    location: "Mumbai, India",
  },
];
  console.log(jobOpenings);

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, index) {
        return <div key={index}>
          <Card brandLogo={elem.brandLogo} datePosted={elem.datePosted} company={elem.companyName} post ={elem.jobTitle} tag1={elem.tag1} tag2={elem.tag2} pay ={elem.pay} location ={elem.location}/>
        </div>  
      })}
    </div>
  );
};

export default App;
