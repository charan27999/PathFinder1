document.querySelector(".btn-color").addEventListener("click",(e)=>{
e.preventDefault();
     window.open("#about");
});
// document.querySelector(".arrow").addEventListener("click",(e)=>{
//     // const imageId = e.target.id;
//     e.preventDefault();
//     window.open("#job-site");
// });

// job site
function showCategory(category) {
  document.getElementById("software").style.display =
    category === "software" ? "flex" : "none";
  document.getElementById("industrial").style.display =
    category === "industrial" ? "flex" : "none";

  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  event.currentTarget.classList.add("active");
}

// Modal functionality
function showDetails(title, details) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDetails").innerText = details;
  document.getElementById("jobModal").style.display = "block";
}

function closeModal() {
  document.getElementById("jobModal").style.display = "none";
}

// Close modal on click outside
window.onclick = function (event) {
  const modal = document.getElementById("jobModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

// business-site
const send1=document.getElementById("send")
const get1=document.getElementById("get1")
const get2=document.getElementById("get2")
const get3=document.getElementById("get3")

get1.style.display="none";
get2.style.display="none";
get3.style.display="none";
b4.style.display="none";


const data={
    b1: "BUSSINESS:It is the activity of making once living or making money by producing or buying and selling products",
    b2:"JOB : It is a position of employement with fixed hours and salary,BUSSINESS: It is owning and running an enterprise with greater risk and reward potential",
    b3:" Here we have  lot of bussinesses are there example :DAIRY FORM,GOAT FORM ,COUNTRY CHICKEN FORM "
};
document.getElementById('b1').onclick=()=>{
    b4.style.display="block";
    send1.style.display='none';
     get3.style.display='none';
    // get2.style.display='none';
    get2.style.display='none'
    get1.style.display='block'
    get1.textContent=data.b1;

}
document.getElementById('b2').onclick=()=>{
    b4.style.display="block";
    send1.style.display='none';
     get1.style.display='none';
      get3.style.display='none';
     get2.style.display='block';
    get2.textContent=data.b2;
}
document.getElementById('b3').onclick=()=>{
    b4.style.display="block";
    send1.style.display='none';
    get1.style.display='none';
     get2.style.display='none';
    get3.style.display='block';
    get3.textContent=data.b3;
};

document.getElementById("b4").onclick=()=>{
    b4.style.display="none"
     send1.style.display='block';
   get1.style.display='none';
     get2.style.display='none';
    get3.style.display='none';
};

//contact
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  // Show success message
  document.getElementById("successMsg").classList.remove("hidden");

  // Clear form
  this.reset();

  // Hide message after 3 seconds (optional)
  setTimeout(() => {
    document.getElementById("successMsg").classList.add("hidden");
  }, 3000);
});