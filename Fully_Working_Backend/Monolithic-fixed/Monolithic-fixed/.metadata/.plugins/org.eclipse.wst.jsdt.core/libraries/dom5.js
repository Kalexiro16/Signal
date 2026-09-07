

Document.prototype.querySelector=function(selectors){return new Element();};

Document.prototype.querySelectorAll=function(selectors){return new NodeList();};

DocumentFragment.prototype.querySelector=function(selectors){return new Element();};

DocumentFragment.prototype.querySelectorAll=function(selectors){return new NodeList();};

Element.prototype.querySelector=function(selectors){return new Element();};

Element.prototype.querySelectorAll=function(selectors){return new NodeList();};

History.prototype.state=new Object();

History.prototype.pushState=function(data,title,url){};

History.prototype.replaceState=function(data,title,url){};

Window.prototype.sessionStorage=new Storage();

Window.prototype.localStorage=new Storage();

function Storage(){};
Storage.prototype=new Object();

Storage.prototype.length=new Number();

Storage.prototype.key=function(index){return new String();};

Storage.prototype.getItem=function(key){return new String();};

Storage.prototype.setItem=function(key,value){};

Storage.prototype.removeItem=function(key){};

Storage.prototype.clear=function(){};

function WebSocket(url){};
WebSocket.prototype=new Object();

WebSocket.prototype.CONNECTING=0;

WebSocket.prototype.OPEN=1;

WebSocket.prototype.CLOSING=2;

WebSocket.prototype.CLOSED=3;

WebSocket.prototype.url=new String();

WebSocket.prototype.readyState=new Number();

WebSocket.prototype.bufferedAmount=new Number();

WebSocket.prototype.extensions=new String();

WebSocket.prototype.protocol=new String();

WebSocket.prototype.binaryType=new String();

WebSocket.prototype.close=function(code,reason){};

WebSocket.prototype.send=function(data){};

Navigator.prototype.geolocation=new Geolocation();

function Geolocation(){};
Geolocation.prototype=new Object();

Geolocation.prototype.getCurrentPosition=function(successCallback,errorCallback,options){};

Geolocation.prototype.watchPosition=function(successCallback,errorCallback,options){return new Number();};

Geolocation.prototype.clearWatch=function(watchId){};

function Coordinates(){};
Coordinates.prototype=new Object();

Coordinates.prototype.latitude=new Number();;

Coordinates.prototype.longitude=new Number();;

Coordinates.prototype.altitude=new Number();;

Coordinates.prototype.accuracy=new Number();;

Coordinates.prototype.altitudeAccuracy=new Number();;

Coordinates.prototype.heading=new Number();;

Coordinates.prototype.speed=new Number();

function Position(){};
Position.prototype=new Object();

Position.prototype.coords=new Coordinates();

Position.prototype.timestamp=new Number;

function PositionError(){};
PositionError.prototype=new Object();

PositionError.prototype.PERMISSION_DENIED=1;

PositionError.prototype.POSITION_UNAVAILABLE=2;

PositionError.prototype.TIMEOUT=3;

PositionError.prototype.code=new Number();

PositionError.prototype.message=new String();

function PositionOptions(){};
PositionOptions.prototype=new Object();

PositionOptions.prototype.enableHighAccuracy=new Boolean();

PositionOptions.prototype.timeout=new Number();

PositionOptions.prototype.maximumAge=new Number();

function TimeRanges(){};
TimeRanges.prototype=new Object();

TimeRanges.prototype.length=new Number();

function start(index) {return new Number();};

function end(index) {return new Number();};

function MediaError(){};
MediaError.prototype=new Object();

MediaError.prototype.MEDIA_ERR_ABORTED=1;

MediaError.prototype.MEDIA_ERR_NETWORK=2;

MediaError.prototype.MEDIA_ERR_DECODE=3;

MediaError.prototype.MEDIA_ERR_SRC_NOT_SUPPORTED=4;

MediaError.prototype.code=new Number();

function HTMLMediaElement(){};
HTMLMediaElement.prototype = new HTMLElement();

HTMLMediaElement.prototype.src=new String();

HTMLMediaElement.prototype.currentSrc=new String();

HTMLMediaElement.prototype.crossOrigin=new String();

HTMLMediaElement.prototype.NETWORK_EMPTY=0;

HTMLMediaElement.prototype.NETWORK_IDLE=1;

HTMLMediaElement.prototype.NETWORK_LOADING=2;

HTMLMediaElement.prototype.NETWORK_NO_SOURCE=3;

HTMLMediaElement.prototype.networkState=new Number();

HTMLMediaElement.prototype.preload=new String();

HTMLMediaElement.prototype.buffered=new TimeRanges();

HTMLMediaElement.prototype.load=function(){};

HTMLMediaElement.prototype.canPlayType=function(type){new String();};

HTMLMediaElement.prototype.HAVE_NOTHING=0;

HTMLMediaElement.prototype.HAVE_METADATA=1;

HTMLMediaElement.prototype.HAVE_CURRENT_DATA=2;

HTMLMediaElement.prototype.HAVE_FUTURE_DATA=3;

HTMLMediaElement.prototype.HAVE_ENOUGH_DATA=4;

HTMLMediaElement.prototype.readyState=new Number();

HTMLMediaElement.prototype.seeking=new Boolean();

HTMLMediaElement.prototype.currentTime=new Number();

HTMLMediaElement.prototype.initialTime=new Number();

HTMLMediaElement.prototype.duration=new Number();

HTMLMediaElement.prototype.startOffsetTime=new Date();

HTMLMediaElement.prototype.paused=new Boolean();

HTMLMediaElement.prototype.defaultPlaybackRate=new Number();

HTMLMediaElement.prototype.playbackRate=new Number();

HTMLMediaElement.prototype.played=new TimeRanges();

HTMLMediaElement.prototype.seekable=new TimeRanges();

HTMLMediaElement.prototype.ended=new Boolean();

HTMLMediaElement.prototype.autoplay=new Boolean();

HTMLMediaElement.prototype.loop=new Boolean();

HTMLMediaElement.prototype.play=function(){};

HTMLMediaElement.prototype.pause=function(){};

HTMLMediaElement.prototype.controls=new Boolean();

HTMLMediaElement.prototype.volume=new Number();

HTMLMediaElement.prototype.muted=new Boolean();

HTMLMediaElement.prototype.defaultMuted=new Boolean();

function HTMLAudioElement(src){};
HTMLAudioElement.prototype = new HTMLMediaElement();

function HTMLVideoElement(){};
HTMLVideoElement.prototype = new HTMLMediaElement();

HTMLVideoElement.prototype.width=new Number();

HTMLVideoElement.prototype.height=new Number();

HTMLVideoElement.prototype.videoWidth=new Number();

HTMLVideoElement.prototype.videoHeight=new Number();

HTMLVideoElement.prototype.poster=new String();

