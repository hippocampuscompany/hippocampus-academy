$(document).ready(function(){
	$("#teacherenroll_form").bootstrapValidator({
        message: 'This value is not valid',
        feedbackIcons: {
            valid: 'glyphicon glyphicon-ok',
            invalid: 'glyphicon glyphicon-remove',
            validating: 'glyphicon glyphicon-refresh'
        },
        fields: {
			    school_name: {
					message: 'School name is not valid',
					validators: {
						notEmpty: {
							message: 'School name is required and cannot be empty'
						}
					}
				},
				school_url: {
					message: 'URL is not valid',
					validators: {
						notEmpty: {
							message: 'URL is required and cannot be empty'
						}
					}
				},
				school_location: {
					message: 'Location is not valid',
					validators: {
						notEmpty: {
							message: 'Location is required and cannot be empty'
						}
					}
				},
				name: {
					message: 'Name is not valid',
					validators: {
						notEmpty: {
							message: 'Name is required and cannot be empty'
						},
						stringLength: {
							min: 3,
							max: 30,
							message: 'Name must be more than 3 and less than 30 characters long'
						}
					}
				},
				email: {
					validators: {
						notEmpty: {
							message: 'Email is required and cannot be empty'
						},
						regexp: {
							// Simple regex for basic email validation
							regexp: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
							message: 'Please enter a valid email address'
						}
					}
				},
				 mobile: {
					validators: {
						notEmpty: {
							message: 'Mobile number is required and cannot be empty '
						},
						stringLength: {
							min: 10,
							max: 10,
							message: 'Mobile number must be 10 characters long '
						},
						regexp: {
							regexp: /^[0-9]+$/,
							message: 'Mobile number can only consist of numbers '
						}
					}
				},
				teachers_count: {
					message: 'Teachers Count is not valid',
					validators: {
						notEmpty: {
							message: 'Teachers Count is required and cannot be empty'
						}
					}
				},
			}
		}).on('success.form.bv', function(e) {
	
	$("#teacherenroll_form").submit(function(event){
		

    console.log(new FormData(this))
	
	var valuesToSubmit = $(this).serializeArray();  // jQuery array of {name, value}
	var input = {};
	valuesToSubmit.forEach(function(item) {
		input[item.name] = item.value;
	});
	
	page_url=window.location.href;
	pathname = new URL(page_url).pathname;   // "/hippocampus-academy/"
	page_name = pathname.split("/").filter(Boolean).pop(); // "hippocampus-academy"
	if (typeof page_name === "undefined") {
		page_name="index";
	}
	
	desktop_mobile="";
	if (document.body.offsetWidth < 768) {
		desktop_mobile="mobile";
	}
	else{
		desktop_mobile="desktop";
	}
	

	// Transform logic
	const dataObj = {
	  data: {
		school_name: input.school_name,
		school_url: input.school_url,
		school_location: input.school_location,
		name: input.name,
		email: input.email,
		mobile: input.mobile,
		teachers_count: input.teachers_count,
		page_name: page_name,
		page_url: page_url,
		desktop_mobile: desktop_mobile,
		formname: 'HAD Form2'
	  }
	};
	
	
	//alert(JSON.stringify(dataObj)); // key–value pairs


	event.preventDefault();
	var valuesToSubmit = $(this).serialize();
	$.ajax({
	url:"https://axonlabs.ai/hlc-strapi/api/teacherenroll-submissions",
	type: "POST",      				// Type of request to be send, called as method
	data:  JSON.stringify(dataObj),	// Data sent to server, a set of key/value pairs representing form fields and values 
	contentType: "application/json",       		// The content type used when sending data to the server. Default is: "application/x-www-form-urlencoded"
	cache: false,					// To unable request pages to be cached
	processData:false,  			// To send DOMDocument or non processed data file it is set to false (i.e. data should not be in the form of string)
	beforeSend:function(){
		document.getElementById("teacherenroll_form_btn").innerHTML='Processing &nbsp;<i class="spinner-border spinner-border-sm"></i>';
	}
	}).done(function(response){
		
				 document.getElementById("teacherenroll_form_btn").innerHTML="Submit";
				
				
		//alert(data)
		
				if (response.data && Object.keys(response.data).length > 0) {
					Swal.fire({
					
			title: '',
			html: 'Thanks for submitting the details!',
			icon: 'success',
			confirmButtonColor: '#3085d6',
			confirmButtonText: 'OK'
		}).then((result) => {
			location.reload();
		});
				
				}
				else{
					swal({
							title:"Error", 
							text:"An Unexpected Error has occurred, Please try again", 
							type: "error",
							allowOutsideClick: false
						}).then(function () {
							return false;

						});
				}
				
				 
				
			 });
	});
	});
});