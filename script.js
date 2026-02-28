// Run after page loads
document.addEventListener("DOMContentLoaded", function(){

let dropdown = document.getElementById("type");
let img = document.getElementById("infraImage");

// Change image when dropdown changes
dropdown.addEventListener("change", function(){

let value = dropdown.value;

if(value === "Road"){
img.src = "road.jpg";
}
else if(value === "Bridge"){
img.src = "bridge.jpg";
}
else if(value === "Pipeline"){
img.src = "pipeline.jpg";
}

});

});


// ---------------- RISK DETECTION ----------------
function detect(){

let type=document.getElementById("type").value;
let weather=document.getElementById("weather").value;
let humidity=parseInt(document.getElementById("humidity").value);
let material=document.getElementById("material").value;
let age=parseInt(document.getElementById("age").value);
let location=document.getElementById("location").value;

let score=0;

if(weather=="sunny") score+=1;
if(weather=="rainy") score+=3;
if(weather=="flood") score+=5;

if(humidity<50) score+=1;
else if(humidity<=70) score+=3;
else score+=5;

if(material=="concrete") score+=2;
if(material=="asphalt") score+=3;
if(material=="steel") score+=5;

if(age<10) score+=1;
else if(age<=20) score+=3;
else score+=5;

let risk="LOW";
let color="green";
let message="Safe Condition";
let action="Routine Monitoring Recommended";

if(score>12){
risk="HIGH";
color="red";
message="⚠ Immediate Failure Risk!";
action="Urgent Structural Inspection Required";
}
else if(score>6){
risk="MEDIUM";
color="orange";
message="⚠ Maintenance Required";
action="Preventive Maintenance Needed";
}

document.getElementById("result").innerHTML=
"Total Score: "+score+
"<br><span style='color:"+color+"'>Risk Level: "+risk+"</span>";

document.getElementById("report").innerHTML=
"<h3>Inspection Report</h3>"+
"Infrastructure: "+type+"<br>"+
"Location: "+location+"<br>"+
"Weather: "+weather+"<br>"+
"Material: "+material+"<br>"+
"Age: "+age+" years<br><br>"+
"<b>"+message+"</b><br>"+
"Recommendation: "+action;

}