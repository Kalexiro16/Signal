

Window.prototype.createRequest= function(){return new XMLHttpRequest();};

XMLHttpRequest.prototype=new Object();
function XMLHttpRequest(){};

XMLHttpRequest.prototype.onreadystatechange=function(){};

XMLHttpRequest.prototype.readyState=0;

XMLHttpRequest.prototype.responseText="";

XMLHttpRequest.prototype.responseXML=new Document();

XMLHttpRequest.prototype.status=0;

XMLHttpRequest.prototype.statusText="";

XMLHttpRequest.prototype.abort=function(){};

XMLHttpRequest.prototype.getAllResponseHeaders=function(){return "";};

XMLHttpRequest.prototype.open=function(method, url, async, username, password){};

XMLHttpRequest.prototype.send=function(body){};

XMLHttpRequest.prototype.setRequestHeader=function(header,value){};

XMLHttpRequest.prototype.getResponseHeader=function(header){return "";};
