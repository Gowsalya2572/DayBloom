const EMAIL_PATTERN=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function validateSignUp({name='',email='',password='',confirmPassword=''}){
 const errors={};
 if(name.trim().length<2)errors.name='Enter your name (at least 2 characters).';
 if(!EMAIL_PATTERN.test(email.trim()))errors.email='Enter a valid email address.';
 if(password.length<8)errors.password='Use at least 8 characters.';
 if(password!==confirmPassword)errors.confirmPassword='Passwords do not match.';
 return errors;
}
export function validateSignIn({email='',password=''}){
 const errors={};
 if(!EMAIL_PATTERN.test(email.trim()))errors.email='Enter a valid email address.';
 if(!password)errors.password='Enter your password.';
 return errors;
}
