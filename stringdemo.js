exports.showStrings = function(x, y, z) {
	console.log(x);
	console.log(y);

	console.log("concat using(+): ", (x + y));
	console.log("concat using function:", (x.concat(y)));
	console.log("split string:", (x.split(' ')));
	console.log("join string:", (z.join(',')));
	console.log("char at ind 5:", x.charAt(5));
};

