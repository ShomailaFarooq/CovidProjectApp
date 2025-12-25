//function to validate name
   validatename=function()
   {
	   var n=document.getElementById("nm").value;
	   var ptag=document.getElementById("nmerr");
       var flag=true;
       
		if(n.trim().length<=0)
	    {
					ptag.innerHTML="Name cannot be blank!";
					flag=false;			
	    }
         else if(n.length>6)
	     {				
					for(var i=0;i<n.length;i++)
					{
						if(!(n.charCodeAt(i)>=65 && n.charCodeAt(i)<=90) && !(n.charCodeAt(i)>=97 && n.charCodeAt(i)<=122) && !(n.charCodeAt(i)==32))
						{
							ptag.innerHTML="Name should contain only alphabets!";
							flag= false;						
						}
					}				
	     }
        else if(n.length<6)
	    {
					ptag.innerHTML="Length should be greater than 6!";
						flag= false;					
	    }	
		else 
	    {		
			flag= true;	    
	    }
         
        if(flag==true)
        {
	     ptag.innerHTML="";
        }
        return flag;			
   }

//function to validate gender				
   function validateGender()
   {
				var g = document.getElementById("gender").value;
                var gtag=document.getElementById("gerr");
				if(g.trim().length<=0)
			   {
			      gtag.innerHTML="Gender is mandatory field!";
	              return false;
               }
                  gtag.innerHTML="";
			      return true;
   }
	
//function to validate age				
   function validateAge()
   {
				var a=document.getElementById("age").value;
	            var a=parseInt(agestring);
				var atag=document.getElementById("aerr");
				var flag=true;
				    
			    if(agestring.trim().length<=0)
				{
					atag.innerHTML="Age is mandatory field!";
	                flag= false;
                }
                else if(a<18 || a>60)
                {
                    atag.innerHTML="Age cannot be less than 18 and greater than 60!";
	                flag= false;
                }
                else
                {
					flag= true;
			    }
					
				if(flag==true)
				{
					atag.innerHTML="";
				}
					
					return flag;
   }


//function to validate preferences
   function validatePref()
   {
				var pref = document.getElementsByName("preference");
				var preftag=document.getElementById("perr");
			   if(pref[0].checked)
				{
		           preftag.innerHTML="";
		           return true;
	            }
	           else if(pref[1].checked)
                {
		           preftag.innerHTML="";
		           return true;
	            }
					preftag.innerHTML="Please Choose A Vaccine!";
	                return false;
               
   }

  
//function to display data                             
   function displayUserDetails()
   {
	  var name=document.getElementById("nm").value;
	  var gender=document.getElementById("gender").value;
      var age=document.getElementById("age").value;
      var pr="";
    
      if(document.getElementById("covaxin").checked)
      {
	    pr=document.getElementById("covaxin").value;
	  }
      else if(document.getElementById("covishield").checked)
      {
        pr=document.getElementById("covishield").value;
      }

      s="<table border='2' bgcolor='#f2ffe5'><tr><th>Name</th><th>Gender</th><th>Age</th><th>Preference</th></tr>"
	  s+="<tr>";
	  s+="<td>"+name+"</td><td>"+gender+"</td><td>"+age+"</td><td>"+pr+"</td>";
	  s+="</tr>";
      s+="</table>";
	  
	  document.getElementById("mydata").innerHTML+=s;
   }
 		
//function to check validation
   function validateData()
   {
	   var nmflag=validatename();
	   var gflag=validateGender();
       var aflag=validateAge();
       var pflag=validatePref();

	   if(nmflag && gflag&& aflag&& pflag)
       {
	      
	      return true;
	   
	   }
	    return false;
   }

function displayUrl()
{
	if(document.getElementById("covaxin").checked)
	{  url="http://localhost:8080/ajaxjson/Covaxin.json";}
	
	else if(document.getElementById("covishield").checked)
	{  url="http://localhost:8080/ajaxjson/Covishield.json";}   
	  var text=url;
	  var exp = /(\b(https?|ftp|file):\/\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|])/ig;
	  var text1=text.replace(exp, "<a href='$1'>$1</a>");
	  var exp2 =/(^|[^\/])(www\.[\S]+(\b|$))/gim;
	  document.getElementById("myurl").innerHTML+=text1.replace(exp2, '$1<a target="_blank" href="http://$2">$2</a>');
}

function getData()
{
	  
	  var x=validateData();
      if(x)
    {
      //displayUserDetails();
  
      var pref=document.getElementsByName("preference");
	  var cova = pref[0].checked;
      var covi = pref[1].checked;
      var id;
	  if(cova){
		id=1;
	  }
	  else if(covi){
		id=2;
	  }
	  //1. create object
	  xhr = new XMLHttpRequest();
      xhr.open("GET","getpreference?id="+id,true);;
	  xhr.onreadystatechange=function(){
		  //alert("ready state"+xhr.readyState);
		  if((xhr.readyState==4) && (xhr.status==200)){
			  var plist=xhr.responseText;
			//  alert(plist);
			 document.getElementById("mydata").innerHTML="My Details:";
			 displayUserDetails();
		     document.getElementById("mydiv").innerHTML="Preference Details:";
			 displayData(plist);
		  }
	 }
	 xhr.send();
    }
    else
    {
	alert("Please enter complete data!");
    }

}


function displayData(plist)
{
	
     var proddata=JSON.parse(plist);
  
    if(document.getElementById("covaxin").checked)
    {
	
	   str="<table border='2' bgcolor='#f2ffe5'><tr><th>Name</th><th>Second Dose</th><th>Side Effects</th><th>Precautions</th></tr>"
	  for(p of proddata)
	  {
		  str+="<tr>";
		  str+="<td>"+p.name+"</td><td>"+p.seconddose+"</td><td>"+p.sideeffects+"</td><td>"+p.precautions+"</td>";
		  str+="</tr>";
	  }
	   
    }
    
    else if(document.getElementById("covishield").checked)
    {
   
	   str="<table border='2' bgcolor='#f2ffe5'><tr><th>Name</th><th>Second Dose</th><th>Side Effects</th><th>Precautions</th></tr>"
	  for(p of proddata)
	  {
		  str+="<tr>";
		  str+="<td>"+p.name+"</td><td>"+p.seconddose+"</td><td>"+p.sideeffects+"</td><td>"+p.precautions+"</td>";
		  str+="</tr>";  
	  }
    }
   
	str+="</table>";
	document.getElementById("mydiv").innerHTML+=str; 
}
