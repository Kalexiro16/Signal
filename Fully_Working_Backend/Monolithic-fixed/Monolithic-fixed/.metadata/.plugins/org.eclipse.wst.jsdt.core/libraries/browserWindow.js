
function BarProp(){};
BarProp.prototype = new Array();

function Window(){};
Window.prototype = new EventTarget();
Window.prototype.self = new Window();
Window.prototype.window = new Window();
Window.prototype.frames = new Array();

Window.prototype.closed = new Boolean();

Window.prototype.defaultStatus = "";

Window.prototype.document= new HTMLDocument();

Window.prototype.history= new History();

Window.prototype.location=new Location();

Window.prototype.name = "";

Window.prototype.navigator = new Navigator();

Window.prototype.opener = new Window();

Window.prototype.outerWidth = 0;

Window.prototype.outerHeight = 0;

Window.prototype.pageXOffset = 0;

Window.prototype.pageYOffset = 0;

Window.prototype.parent = new Window();

Window.prototype.screen = new Screen();

Window.prototype.status = "";

Window.prototype.top = new Window();

Window.prototype.innerWidth = 0;

Window.prototype.innerHeight = 0;

Window.prototype.screenX = 0;

Window.prototype.screenY = 0;

Window.prototype.screenLeft = 0;

Window.prototype.screenTop = 0;

Window.prototype.length = 0;
Window.prototype.scrollbars= new BarProp();
Window.prototype.scrollX=0;
Window.prototype.scrollY=0;
Window.prototype.content= new Window();
Window.prototype.menubar= new BarProp();
Window.prototype.toolbar= new BarProp();
Window.prototype.locationbar= new BarProp();
Window.prototype.personalbar= new BarProp();
Window.prototype.statusbar= new BarProp();
Window.prototype.directories= new BarProp();
Window.prototype.scrollMaxX=0;
Window.prototype.scrollMaxY=0;
Window.prototype.fullScreen="";
Window.prototype.frameElement="";

Window.prototype.alert = function(message){};

Window.prototype.blur = function(){};

Window.prototype.clearInterval = function(intervalID){};

Window.prototype.clearTimeout = function(intervalID){};

Window.prototype.close = function(){};

Window.prototype.confirm = function(arg){return false;};

Window.prototype.focus = function(){};

Window.prototype.getComputedStyle = function(element,pseudoElt ){return new Object();};

Window.prototype.moveTo = function(x,y){};

Window.prototype.moveBy = function(deltaX,deltaY){};

Window.prototype.open = function(url, windowName, windowFeatures, optionalArg4){return new Window();};

Window.prototype.print = function(){};

Window.prototype.prompt = function(text, value){return "";};

Window.prototype.resizeTo=function(newOuterWidth,newOuterHeight){};

Window.prototype.resizeBy=function(deltaX,deltaY){};

Window.prototype.scrollTo=function(x,y){};

Window.prototype.scrollBy=function(pixelX,pixelY){};

Window.prototype.setInterval=function(callback, delay){return 0;};

Window.prototype.setTimeout=function(callback, delay){ return 0;};

Window.prototype.atob=function(encodedData){return "";};

Window.prototype.btoa=function(stringToEncode){return "";};

Window.prototype.setResizable=function(resizable){};

Window.prototype.captureEvents=function(eventType){};
Window.prototype.releaseEvents=function(eventType){};
Window.prototype.routeEvent=function(eventType){};
Window.prototype.enableExternalCapture=function(){};
Window.prototype.disableExternalCapture=function(){};
Window.prototype.find=function(){};
Window.prototype.back=function(){};
Window.prototype.forward=function(){};
Window.prototype.home=function(){};
Window.prototype.stop=function(){};

Window.prototype.scroll=function(pixelX,pixelY){};

function History(){};
History.prototype=new Object();
History.prototype.history = new History();

History.prototype.length = 0;

History.prototype.back = function(){};

History.prototype.forward = function(){};

History.prototype.go = function(arg){};

function Location(){};
Location.prototype = new Object();
Location.prototype.location = new Location();

Location.prototype.hash = "";

Location.prototype.host = "";

Location.prototype.hostname = "";

Location.prototype.href = "";

Location.prototype.pathname = "";

Location.prototype.port = "";

Location.prototype.protocol = "";

Location.prototype.search = "";

Location.prototype.assign = function(arg){};

Location.prototype.reload = function(optionalArg){};

Location.prototype.replace = function(arg){};

function Navigator(){};
Navigator.prototype = new Object();
Navigator.prototype.navigator = new Navigator();

Navigator.prototype.appCodeName = "";

Navigator.prototype.appName = "";

Navigator.prototype.appVersion = "";

Navigator.prototype.cookieEnabled = new Boolean();

Navigator.prototype.mimeTypes = new Array();

Navigator.prototype.platform = "";

Navigator.prototype.plugins = new Array();

Navigator.prototype.userAgent = "";

Navigator.prototype.javaEnabled = function(){return false;};

function Screen(){};
Screen.prototype = new Object();
Screen.prototype.screen = new Screen();

Navigator.prototype.availHeight = 0;

Navigator.prototype.availWidth = 0;

Navigator.prototype.colorDepth = 0;

Navigator.prototype.height = 0;

Navigator.prototype.width = 0;

Event.prototype=new Object();

Event.prototype.CAPTURING_PHASE = 1;
Event.prototype.AT_TARGET = 2;
Event.prototype.BUBBLING_PHASE = 3;

Event.prototype.type="";
Event.prototype.target=new EventTarget();
Event.prototype.currentTarget=new EventTarget();
Event.prototype.eventPhase=0;
Event.prototype.bubbles=false;
Event.prototype.cancelable=false;
Event.prototype.timeStamp=0;
Event.prototype.stopPropagation=function(){};
Event.prototype.preventDefault=function(){};

Event.prototype.initEvent=function(eventTypeArg, 
                             canBubbleArg, 
                             cancelableArg){};
function EventListener(){};
EventListener.prototype=new Object();

EventListener.prototype.handleEvent=function(event){};

function EventTarget(){};
EventTarget.prototype=new Object();

EventTarget.prototype.dispatchEvent=function(event){};

EventTarget.prototype.addEventListener=function(type, listener, useCapture){};

EventTarget.prototype.removeEventListener=function(type, listener, useCapture){};
