const myurl=new URL('https://www.google.com/search?q=nodejs&rlz=1C1RXQR_enIN1127IN1127&oq=nodejs&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIKCAEQABixAxiABDIHCAIQABiABDIKCAMQABixAxiABDIHCAQQABiABDIKCAUQABiABBi0BzIKCAYQABixAxiABDIHCAcQABiABDIHCAgQABiABDIHCAkQABiABNIBCTMwNjZqMGoxNagCCLACAfEFpxiwGLxrRpM&sourceid=chrome&source=chrome.rb&ie=UTF-8');
console.log(myurl.protocol);
console.log(myurl.host);
console.log(myurl.hostname);
console.log(myurl.pathname);
console.log(myurl.port);
console.log(myurl.search);