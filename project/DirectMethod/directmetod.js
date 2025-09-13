var allForms=document.forms;
console.log(allForms)
allForms[0].elements[0].type="radio"
allForms[0].elements[1].type="radio"
allForms[0].elements[2].type="radio"
allForms[0].elements[0].name="gen"
allForms[0].elements[1].name="gen"
allForms[0].elements[2].name="gen"

allForms[1].elements[0].type="email"
allForms[1].elements[0].placeholder="Enter the email"
allForms[0].elements[0].required="true"

allForms[1].elements[1].type="password"
allForms[1].elements[1].placeholder="Enter the passweord"
allForms[0].elements[1].required="true"

allForms[1].elements[2].type="submit"
allForms[1].action="https//www.instagram.com"





