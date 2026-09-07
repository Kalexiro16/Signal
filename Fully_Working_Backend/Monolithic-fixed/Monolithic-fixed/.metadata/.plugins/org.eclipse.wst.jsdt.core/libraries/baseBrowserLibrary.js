

function DOMException(){};
DOMException.prototype = new Object();

DOMException.INDEX_SIZE_ERR=1;

DOMException.DOMSTRING_SIZE_ERR=2;

DOMException.HIERARCHY_REQUEST_ERR=3;

DOMException.WRONG_DOCUMENT_ERR=4;

DOMException.INVALID_CHARACTER_ERR=5;

DOMException.NO_DATA_ALLOWED_ER=6;

DOMException.NO_MODIFICATION_ALLOWED_ERR=7;

DOMException.NOT_FOUND_ERR=8;

DOMException.NOT_SUPPORTED_ERR=9;

DOMException.INUSE_ATTRIBUTE_ERR=10;

DOMException.INVALID_STATE_ERR=11;

DOMException.SYNTAX_ERR=12;

DOMException.INVALID_MODIFICATION_ER=13;

DOMException.NAMESPACE_ERR=14;

DOMException.INVALID_ACCESS_ERR=15;

DOMException.prototype.code=0;

function DOMImplementation(){};
DOMImplementation.prototype = new Object();
 
DOMImplementation.prototype.hasFeature = function(feature, version){return false;};
 
DOMImplementation.prototype.createDocumentType = function(qualifiedName, publicId, systemId){return new DocumentType();};
 
DOMImplementation.prototype.createDocument = function(namespaceURI, qualifiedName, doctype){return new HTMLDocument();}; 

function DocumentFragment(){};
DocumentFragment.prototype=new Node(); 

function Document(){};
Document.prototype = new Node();
 
Document.prototype.defaultView = new Window(); 
 
Document.prototype.doctype = new DocumentType(); 
 
Document.prototype.implementation = new DOMImplementation();
 
Document.prototype.documentElement= new HTMLElement(); 
 
Document.prototype.styleSheets= new Array(); 
  
Document.prototype.createElement=function(tagName){return new HTMLElement();}; 
 
Document.prototype.createDocumentFragment=function(){return new DocumentFragment();}; 
 
Document.prototype.createTextNode=function(data){return new Text();}; 
 
Document.prototype.createComment=function(data){return new Comment();}; 

Document.prototype.createCDATASection=function(data){}; 

Document.prototype.createProcessingInstruction=function(target, data){return new ProcessingInstruction();}; 

Document.prototype.createAttribute=function(name){return new Attr();}; 

Document.prototype.createEntityReference=function(name){return new EntityReference();}; 

Document.prototype.getElementsByTagName=function(tagname){return new NodeList();}; 

Document.prototype.importNode=function(importedNode, deep){return new Node();}; 

Document.prototype.createElementNS=function(namespaceURI, qualifiedName){return new HTMLElement();}; 

Document.prototype.createEvent=function(eventType){return new Object();}; 

Document.prototype.createAttributeNS=function(namespaceURI, qualifiedName){return new Attr();}; 

Document.prototype.getElementsByTagNameNS=function(namespaceURI, localName){return new NodeList();}; 
 
Document.prototype.getElementById=function(elementId){return new HTMLElement();};

function Node(){};
Node.prototype=new EventTarget(); 

Node.ELEMENT_NODE=1; 

Node.ATTRIBUTE_NODE=2;

Node.TEXT_NODE=3;

Node.CDATA_SECTION_NODE=4; 

Node.ENTITY_REFERENCE_NODE=5; 

Node.ENTITY_NODE=6;

Node.PROCESSING_INSTRUCTION_NODE=7; 

Node.COMMENT_NODE=8;

Node.DOCUMENT_NODE=9;

Node.DOCUMENT_TYPE_NODE=10; 

Node.DOCUMENT_FRAGMENT_NODE=11; 

Node.NOTATION_NODE=12;
 
Node.prototype.nodeName = ""; 
 
Node.prototype.nodeValue = ""; 
  
Node.prototype.nodeType = 0; 
  
Node.prototype.parentNode=new Node(); 
 
Node.prototype.childNodes=new NodeList(); 
  
Node.prototype.firstChild=new Node(); 
  
Node.prototype.lastChild=new Node();  
  
Node.prototype.previousSibling=new Node(); 
  
Node.prototype.nextSibling=new Node(); 
 
Node.prototype.attributes=new NamedNodeMap();
 
Node.prototype.ownerDocument = new HTMLDocument(); 
 
Node.prototype.namespaceURI=""; 
 
Node.prototype.prefix = ""; 
 
Node.prototype.localName= "";
  
Node.prototype.insertBefore = function(newChild, refChild){return new Node();}; 
 
Node.prototype.replaceChild = function(newChild, oldChild){return new Node();}; 
 
Node.prototype.removeChild = function(oldChild){return new Node();}; 
  
Node.prototype.appendChild = function(newChild){return new Node();}; 
 
Node.prototype.hasChildNodes=function(){return false;}; 
 
Node.prototype.cloneNode=function(deep){return new Node();}; 
 
Node.prototype.normalize = function(){}; 
 
Node.prototype.isSupported=function(feature, version){return false;}; 
 
Node.prototype.hasAttributes=function(){return false;};

function NodeList(){};
NodeList.prototype = new Object();
 
NodeList.prototype.length=0; 
 
NodeList.prototype.item = function(index){return new Node();}; 

function NamedNodeMap(){};
NamedNodeMap.prototype = new Object();

NamedNodeMap.prototype.length=0; 
  
NamedNodeMap.prototype.getNamedItem=function(name){return new Node();}; 
 
NamedNodeMap.prototype.setNamedItem=function(arg){return new Node();}; 
 
NamedNodeMap.prototype.removeNamedItem=function(name){return new Node();}; 
 
NamedNodeMap.prototype.item=function(index){return new Node();}; 
 
NamedNodeMap.prototype.getNamedItemNS=function(namespaceURI, localName){return new Node();}; 
 
NamedNodeMap.prototype.setNamedItemNS=function(arg){return new Node();}; 
 
NamedNodeMap.prototype.removeNamedItemNS=function(namespaceURI, localName){return new Node();}; 

function CharacterData(){};
CharacterData.prototype=new Node();

CharacterData.prototype.data=""; 

CharacterData.prototype.length=0; 
 
CharacterData.prototype.substringData=function(offset, count){return "";}; 
  
CharacterData.prototype.appendData=function(arg){}; 
 
CharacterData.prototype.insertData=function(offset, arg){};  
 
CharacterData.prototype.deleteData=function(offset, count){}; 
 
CharacterData.prototype.replaceData=function(offset, count, arg){}; 

function Attr(){};
Attr.prototype = new Node();
 
Attr.prototype.name = ""; 
 
Attr.prototype.specified = false; 
 
Attr.prototype.value = "";
 
Attr.prototype.ownerElement = new Element();

function Element(){};
Element.prototype=new Node(); 

Element.prototype.tagName="";

Element.prototype.addEventListener=function(type, listener, useCapture){}; 

Element.prototype.attachEvent=function(type, listener){}; 

Element.prototype.detachEvent=function(type, listener){}; 

Element.prototype.dispatchEvent=function(event){return false;}; 

Element.prototype.getAttribute=function(name){return "";}; 

Element.prototype.setAttribute=function(name, value){}; 

Element.prototype.removeAttribute=function(name){}; 

Element.prototype.getAttributeNode=function(name){return new Attr();}; 

Element.prototype.setAttributeNode=function(newAttr){return new Attr();}; 
 
Element.prototype.removeAttributeNode=function(oldAttr){return new Attr();}; 

Element.prototype.getElementsByTagName=function(name){return new NodeList();}; 

Element.prototype.getAttributeNS=function(namespaceURI, localName){return "";}; 

Element.prototype.setAttributeNS=function(namespaceURI, qualifiedName, value){}; 
 
Element.prototype.removeAttributeNS=function(namespaceURI, localName){}; 

Element.prototype.getAttributeNodeNS=function(namespaceURI, localName){return new Attr();}; 

Element.prototype.setAttributeNodeNS=function(newAttr){return new Attr();}; 

Element.prototype.getElementsByTagNameNS=function(namespaceURI, localName){return new NodeList();}; 
 
Element.prototype.hasAttribute=function(name){return false;}; 

Element.prototype.hasAttributeNS=function(namespaceURI, localName){return false;}; 

function Text(){};
Text.prototype = new CharacterData();

Text.prototype.splitText = function(offset) {return new Text();};

function Comment(){};
Comment.prototype = new CharacterData();

function CDATASection(){};
CDATASection.prototype = new Text();

function DocumentType(){};
DocumentType.prototype = new Node();

DocumentType.prototype.name=""; 

DocumentType.prototype.entities = new NamedNodeMap();

DocumentType.prototype.notations=new NamedNodeMap(); 

DocumentType.prototype.publicId=""; 

DocumentType.prototype.systemId=""; 

DocumentType.prototype.internalSubset="";

function Notation(){};
Notation.prototype=new Node(); 
  
Notation.prototype.publicId=""; 
 
Notation.prototype.systemId="";

function Entity(){}; 
Entity.prototype=new Node();
  
Entity.prototype.publicId="";
  
Entity.prototype.systemId=""; 
  
Entity.prototype.notationName=""; 

function EntityReference(){};
EntityReference.prototype=new Node();

function ProcessingInstruction(){}; 
ProcessingInstruction.prototype=new Node();
 
ProcessingInstruction.prototype.target="";
 
ProcessingInstruction.prototype.data=""; 

function HTMLCollection(){};
HTMLCollection.prototype = new Object();

HTMLCollection.prototype.length=0;

HTMLCollection.prototype.item = function(index){return new Node();};

HTMLCollection.prototype.namedItem = function(index){return new Node();};

function HTMLOptionsCollection(){};
HTMLOptionsCollection.prototype = new Object();

HTMLOptionsCollection.prototype.length=0;

HTMLOptionsCollection.prototype.item = function(index){return new Node();};

HTMLOptionsCollection.prototype.namedItem = function(index){return new Node();};

function HTMLDocument(){};
HTMLDocument.prototype = new Document();

HTMLDocument.prototype.title="";

HTMLDocument.prototype.referrer="";

HTMLDocument.prototype.domain="";

HTMLDocument.prototype.URL="";

HTMLDocument.prototype.body=new HTMLElement();

HTMLDocument.prototype.images=new HTMLCollection();

HTMLDocument.prototype.applets=new HTMLCollection();

HTMLDocument.prototype.links=new HTMLCollection();

HTMLDocument.prototype.forms=new HTMLCollection();

HTMLDocument.prototype.anchors=new HTMLCollection();

HTMLDocument.prototype.cookie="";

HTMLDocument.prototype.lastModified="";

HTMLDocument.prototype.open = function(){};

HTMLDocument.prototype.close = function(){};

HTMLDocument.prototype.write = function(text){};

HTMLDocument.prototype.writeln = function(text){};

HTMLDocument.prototype.getElementsByName = function(elementName){return new NodeList();};

function HTMLElement(){};
HTMLElement.prototype = new Element();

HTMLElement.prototype.id="";

HTMLElement.prototype.title="";

HTMLElement.prototype.lang="";

HTMLElement.prototype.dir="";

HTMLElement.prototype.className="";

HTMLElement.prototype.innerHTML="";

HTMLElement.prototype.offsetHeight=0;

HTMLElement.prototype.offsetWidth=0;

HTMLElement.prototype.offsetLeft=0;

HTMLElement.prototype.offsetTop=0;

HTMLElement.prototype.offsetParent = new HTMLElement();

HTMLElement.prototype.scrollHeight=0;

HTMLElement.prototype.scrollWidth=0;

HTMLElement.prototype.scrollLeft=0;

HTMLElement.prototype.scrollTop=0;

HTMLElement.prototype.style = new CSS2Properties();

function HTMLHtmlElement(){};
HTMLHtmlElement.prototype = new HTMLElement();

HTMLHtmlElement.prototype.version="";

function HTMLHeadElement(){};
HTMLHeadElement.prototype = new HTMLElement();

HTMLHeadElement.prototype.profile="";

function HTMLLinkElement(){};
HTMLLinkElement.prototype = new HTMLElement();

HTMLLinkElement.prototype.disabled=false;

HTMLLinkElement.prototype.charset="";

HTMLLinkElement.prototype.href="";

HTMLLinkElement.prototype.hreflang="";

HTMLLinkElement.prototype.media="";

HTMLLinkElement.prototype.rel="";

HTMLLinkElement.prototype.rev="";

HTMLLinkElement.prototype.target="";

HTMLLinkElement.prototype.type="";

function HTMLTitleElement(){};
HTMLTitleElement.prototype = new HTMLElement();

HTMLTitleElement.prototype.text="";

function HTMLMetaElement(){};
HTMLMetaElement.prototype = new HTMLElement();

HTMLMetaElement.prototype.content="";

HTMLMetaElement.prototype.httpEquiv="";

HTMLMetaElement.prototype.name="";

HTMLMetaElement.prototype.scheme="";

function HTMLBaseElement(){};
HTMLBaseElement.prototype = new HTMLElement();

HTMLBaseElement.prototype.href="";

HTMLBaseElement.prototype.target="";

function HTMLIsIndexElement(){};
HTMLIsIndexElement.prototype = new HTMLElement();

HTMLIsIndexElement.prototype.form=new HTMLFormElement();

HTMLIsIndexElement.prototype.prompt="";

function HTMLStyleElement(){};
HTMLStyleElement.prototype = new HTMLElement();

HTMLStyleElement.prototype.disabled=false;

HTMLStyleElement.prototype.media="";

HTMLStyleElement.prototype.type="";

function HTMLBodyElement(){};
HTMLBodyElement.prototype = new HTMLElement();

HTMLBodyElement.prototype.aLink="";

HTMLBodyElement.prototype.background="";

HTMLBodyElement.prototype.bgColor="";

HTMLBodyElement.prototype.link="";

HTMLBodyElement.prototype.text="";

HTMLBodyElement.prototype.vLink="";

function HTMLFormElement(){};
HTMLFormElement.prototype = new HTMLElement();

HTMLFormElement.prototype.elements=new HTMLCollection();

HTMLFormElement.prototype.length=0;

HTMLFormElement.prototype.name="";

HTMLFormElement.prototype.acceptCharset="";

HTMLFormElement.prototype.action="";

HTMLFormElement.prototype.enctype="";

HTMLFormElement.prototype.method="";

HTMLFormElement.prototype.target="";

HTMLFormElement.prototype.submit = function(){};

HTMLFormElement.prototype.reset = function(){};

function HTMLSelectElement(){};
HTMLSelectElement.prototype = new HTMLElement();

HTMLSelectElement.prototype.type="";

HTMLSelectElement.prototype.selectedIndex=0;

HTMLSelectElement.prototype.value="";

HTMLSelectElement.prototype.length=0;

HTMLSelectElement.prototype.form = new HTMLFormElement();

HTMLSelectElement.prototype.options= new HTMLOptionsCollection();

HTMLSelectElement.prototype.disabled=false;

HTMLSelectElement.prototype.multiple=false;

HTMLSelectElement.prototype.name="";

HTMLSelectElement.prototype.size=0;

HTMLSelectElement.prototype.tabIndex=0;

HTMLSelectElement.prototype.add = function(element, before){};

HTMLSelectElement.prototype.remove = function(index){};

HTMLSelectElement.prototype.blur = function(){};

HTMLSelectElement.prototype.focus = function(){};

function HTMLOptGroupElement(){};
HTMLOptGroupElement.prototype = new HTMLElement();

HTMLOptGroupElement.prototype.disabled=false;

HTMLOptGroupElement.prototype.label="";

function Option(text, value, defaultSelected, selected){};
Option.prototype = new HTMLOptionElement();

function HTMLOptionElement(){};
HTMLOptionElement.prototype = new HTMLElement();

HTMLOptionElement.prototype.form = new HTMLFormElement();

HTMLOptionElement.prototype.defaultSelected=false;

HTMLOptionElement.prototype.text="";

HTMLOptionElement.prototype.index=0;

HTMLOptionElement.prototype.disabled=false;

HTMLOptionElement.prototype.label="";

HTMLOptionElement.prototype.selected=false;

HTMLOptionElement.prototype.value="";

function HTMLInputElement(){};
HTMLInputElement.prototype = new HTMLElement();

HTMLInputElement.prototype.defaultValue="";

HTMLInputElement.prototype.defaultChecked=false;

HTMLInputElement.prototype.form = new HTMLFormElement();

HTMLInputElement.prototype.accept="";

HTMLInputElement.prototype.accessKey="";

HTMLInputElement.prototype.align="";

HTMLInputElement.prototype.alt="";

HTMLInputElement.prototype.checked=false;

HTMLInputElement.prototype.disabled=false;

HTMLInputElement.prototype.maxLenght=0;

HTMLInputElement.prototype.name="";

HTMLInputElement.prototype.readOnly=false;

HTMLInputElement.prototype.size=0;

HTMLInputElement.prototype.src="";

HTMLInputElement.prototype.tabIndex=0;

HTMLInputElement.prototype.type="";

HTMLInputElement.prototype.useMap="";

HTMLInputElement.prototype.value="";

HTMLInputElement.prototype.blur = function(){};

HTMLInputElement.prototype.focus = function(){};

HTMLInputElement.prototype.select = function(){};

HTMLInputElement.prototype.click = function(){};

function HTMLTextAreaElement(){};
HTMLTextAreaElement.prototype = new HTMLElement();

HTMLTextAreaElement.prototype.defaultValue="";

HTMLTextAreaElement.prototype.form= new HTMLFormElement();

HTMLTextAreaElement.prototype.accessKey="";

HTMLTextAreaElement.prototype.cols=0;

HTMLTextAreaElement.prototype.disabled=false;

HTMLTextAreaElement.prototype.name="";

HTMLTextAreaElement.prototype.readOnly=false;

HTMLTextAreaElement.prototype.rows=0;

HTMLTextAreaElement.prototype.tabIndex=0;

HTMLTextAreaElement.prototype.type="";

HTMLTextAreaElement.prototype.value="";

HTMLTextAreaElement.prototype.blur = function(){};

HTMLTextAreaElement.prototype.focus = function(){};

HTMLTextAreaElement.prototype.select = function(){};

function HTMLButtonElement(){};
HTMLButtonElement.prototype = new HTMLElement();

HTMLButtonElement.prototype.form = new HTMLFormElement();

HTMLButtonElement.prototype.accessKey = "";

HTMLButtonElement.prototype.disabled=false;

HTMLButtonElement.prototype.name="";

HTMLButtonElement.prototype.tabIndex=0;

HTMLButtonElement.prototype.type="";

HTMLButtonElement.prototype.value="";

function HTMLLabelElement(){};
HTMLLabelElement.prototype = new HTMLElement();

HTMLLabelElement.prototype.form = new HTMLFormElement();

HTMLLabelElement.prototype.accessKey="";

HTMLLabelElement.prototype.htmlFor="";

function HTMLFieldSetElement(){};
HTMLFieldSetElement.prototype = new HTMLElement();

HTMLFieldSetElement.prototype.form = new HTMLFormElement();

function HTMLLegendElement(){};
HTMLLegendElement.prototype = new HTMLElement();

HTMLLegendElement.prototype.form = new HTMLFormElement();

HTMLLegendElement.prototype.accessKey="";

HTMLLegendElement.prototype.align="";

function HTMLUListElement(){};
HTMLUListElement.prototype = new HTMLElement();

HTMLUListElement.prototype.compact=false;

HTMLUListElement.prototype.type="";

function HTMLOListElement(){};
HTMLOListElement.prototype = new HTMLElement();

HTMLOListElement.prototype.compact=false;

HTMLOListElement.prototype.start=0;

HTMLOListElement.prototype.type="";

function HTMLDListElement(){};
HTMLDListElement.prototype = new HTMLElement();

HTMLDListElement.prototype.compact=false;

function HTMLDirectoryElement(){};
HTMLDirectoryElement.prototype = new HTMLElement();

HTMLDirectoryElement.prototype.compact=false;

function HTMLMenuElement(){};
HTMLMenuElement.prototype = new HTMLElement();

HTMLMenuElement.prototype.compact=false;

function HTMLLIElement(){};
HTMLLIElement.prototype = new HTMLElement();

HTMLLIElement.prototype.type="";

HTMLLIElement.prototype.value=0;

function HTMLDivElement(){};
HTMLDivElement.prototype = new HTMLElement();

HTMLDivElement.prototype.align="";

function HTMLParagraphElement(){};
HTMLParagraphElement.prototype = new HTMLElement();

HTMLParagraphElement.prototype.align="";

function HTMLHeadingElement(){};
HTMLHeadingElement.prototype = new HTMLElement();

HTMLHeadingElement.prototype.align="";

function HTMLQuoteElement(){};
HTMLQuoteElement.prototype = new HTMLElement();

HTMLQuoteElement.prototype.align="";

function HTMLPreElement(){};
HTMLPreElement.prototype = new HTMLElement();

HTMLPreElement.prototype.width=0;

function HTMLBRElement(){};
HTMLBRElement.prototype = new HTMLElement();

HTMLBRElement.prototype.clear="";

function HTMLBaseFontElement(){};
HTMLBaseFontElement.prototype = new HTMLElement();

HTMLBaseFontElement.prototype.color="";

HTMLBaseFontElement.prototype.face="";

HTMLBaseFontElement.prototype.size=0;

function HTMLFontElement(){};
HTMLFontElement.prototype = new HTMLElement();

HTMLFontElement.prototype.color="";

HTMLFontElement.prototype.face="";

HTMLFontElement.prototype.size=0;

function HTMLHRElement(){};
HTMLHRElement.prototype = new HTMLElement();

HTMLHRElement.prototype.align="";

HTMLHRElement.prototype.noShade=false;

HTMLHRElement.prototype.size="";

HTMLHRElement.prototype.width="";

function HTMLModElement(){};
HTMLModElement.prototype = new HTMLElement();

HTMLModElement.prototype.cite="";

HTMLModElement.prototype.dateTime="";

function HTMLAnchorElement(){};
HTMLAnchorElement.prototype = new HTMLElement();

HTMLAnchorElement.prototype.accessKey="";

HTMLAnchorElement.prototype.charset="";

HTMLAnchorElement.prototype.coords="";

HTMLAnchorElement.prototype.href="";

HTMLAnchorElement.prototype.hreflang="";

HTMLAnchorElement.prototype.name="";

HTMLAnchorElement.prototype.rel="";

HTMLAnchorElement.prototype.rev="";

HTMLAnchorElement.prototype.shape="";

HTMLAnchorElement.prototype.tabIndex=0;

HTMLAnchorElement.prototype.target="";

HTMLAnchorElement.prototype.type="";

HTMLAnchorElement.prototype.blur = function(){};

HTMLAnchorElement.prototype.focus = function(){};

function Image(width, height){};
Image.prototype = new HTMLImageElement();

function HTMLImageElement(){};
HTMLImageElement.prototype = new HTMLElement();

HTMLImageElement.prototype.name="";

HTMLImageElement.prototype.align="";

HTMLImageElement.prototype.alt="";

HTMLImageElement.prototype.border="";

HTMLImageElement.prototype.height=0;

HTMLImageElement.prototype.hspace=0;

HTMLImageElement.prototype.isMap=false;

HTMLImageElement.prototype.longDesc="";

HTMLImageElement.prototype.src="";

HTMLImageElement.prototype.useMap="";

HTMLImageElement.prototype.vspace=0;

HTMLImageElement.prototype.width=0;

function HTMLObjectElement(){};
HTMLObjectElement.prototype = new HTMLElement();

HTMLObjectElement.prototype.form = new HTMLFormElement();

HTMLObjectElement.prototype.code="";

HTMLObjectElement.prototype.align="";

HTMLObjectElement.prototype.archive="";

HTMLObjectElement.prototype.border="";

HTMLObjectElement.prototype.codeBase="";

HTMLObjectElement.prototype.codeType="";

HTMLObjectElement.prototype.data="";

HTMLObjectElement.prototype.declare=false;

HTMLObjectElement.prototype.height="";

HTMLObjectElement.prototype.hspace=0;

HTMLObjectElement.prototype.name="";

HTMLObjectElement.prototype.standby="";

HTMLObjectElement.prototype.tabIndex=0;

HTMLObjectElement.prototype.type="";

HTMLObjectElement.prototype.useMap="";

HTMLObjectElement.prototype.vspace=0;

HTMLObjectElement.prototype.width="";

HTMLObjectElement.prototype.contentDocument= new HTMLDocument();

function HTMLParamElement(){};
HTMLParamElement.prototype = new HTMLElement();

HTMLParamElement.prototype.name="";

HTMLParamElement.prototype.type="";

HTMLParamElement.prototype.value="";

HTMLParamElement.prototype.valueType="";

function HTMLAppletElement(){};
HTMLAppletElement.prototype = new HTMLElement();

HTMLAppletElement.prototype.align="";

HTMLAppletElement.prototype.alt="";

HTMLAppletElement.prototype.archive="";

HTMLAppletElement.prototype.code="";

HTMLAppletElement.prototype.codeBase="";

HTMLAppletElement.prototype.hight="";

HTMLAppletElement.prototype.hspace=0;

HTMLAppletElement.prototype.name="";

HTMLAppletElement.prototype.object="";

HTMLAppletElement.prototype.vspace=0;

HTMLAppletElement.prototype.width="";

function HTMLMapElement(){};
HTMLMapElement.prototype = new HTMLElement();

HTMLMapElement.prototype.areas = new HTMLCollection();

HTMLMapElement.prototype.name="";

function HTMLAreaElement(){};
HTMLAreaElement.prototype = new HTMLElement();

HTMLAreaElement.prototype.accessKey="";

HTMLAreaElement.prototype.alt="";

HTMLAreaElement.prototype.coords="";

HTMLAreaElement.prototype.href="";

HTMLAreaElement.prototype.noHref=false;

HTMLAreaElement.prototype.shape="";

HTMLAreaElement.prototype.tabIndex=0;

HTMLAreaElement.prototype.target="";

function HTMLScriptElement(){};
HTMLScriptElement.prototype = new HTMLElement();

HTMLScriptElement.prototype.text="";

HTMLScriptElement.prototype.htmlFor="";

HTMLScriptElement.prototype.event="";

HTMLScriptElement.prototype.charset="";

HTMLScriptElement.prototype.defer="";

HTMLScriptElement.prototype.src="";

HTMLScriptElement.prototype.type="";

function HTMLTableElement(){};
HTMLTableElement.prototype = new HTMLElement();

HTMLTableElement.prototype.caption = new HTMLTableCaptionElement();

HTMLTableElement.prototype.tHead = new HTMLTableSelectionElement();

HTMLTableElement.prototype.tFoot = new HTMLTableSelectionElement();

HTMLTableElement.prototype.rows = new HTMLCollection();

HTMLTableElement.prototype.tBodies = new HTMLCollection();

HTMLTableElement.prototype.align="";

HTMLTableElement.prototype.bgColor="";

HTMLTableElement.prototype.border="";

HTMLTableElement.prototype.cellPadding="";

HTMLTableElement.prototype.cellSpacing="";

HTMLTableElement.prototype.frame="";

HTMLTableElement.prototype.rules="";

HTMLTableElement.prototype.summary="";

HTMLTableElement.prototype.width="";

HTMLTableElement.prototype.createTHead = function(){return new HTMLElement();};

HTMLTableElement.prototype.deleteTHead = function(){};

HTMLTableElement.prototype.createTFoot = function(){return new HTMLElement();};

HTMLTableElement.prototype.deleteTFoot = function(){};

HTMLTableElement.prototype.createCaption = function(){return new HTMLElement();};

HTMLTableElement.prototype.deleteCaption = function(){};

HTMLTableElement.prototype.insertRow = function(index){return new HTMLElement();};

HTMLTableElement.prototype.deleteRow = function(index){};

function HTMLTableCaptionElement(){};
HTMLTableCaptionElement.prototype = new HTMLElement();

HTMLTableCaptionElement.prototype.align="";

function HTMLTableColElement(){};
HTMLTableColElement.prototype = new HTMLElement();

HTMLTableColElement.prototype.align="";

HTMLTableColElement.prototype.ch="";

HTMLTableColElement.prototype.chOff="";

HTMLTableColElement.prototype.span=0;

HTMLTableColElement.prototype.vAlign="";

HTMLTableColElement.prototype.width="";

function HTMLTableSelectionElement(){};
HTMLTableSelectionElement.prototype = new HTMLElement();

HTMLTableSelectionElement.prototype.align="";

HTMLTableSelectionElement.prototype.ch="";

HTMLTableSelectionElement.prototype.chOff="";

HTMLTableSelectionElement.prototype.vAlign="";

HTMLTableSelectionElement.prototype.rows="";

HTMLTableSelectionElement.prototype.insertRow = function(index){return new HTMLElement();};

HTMLTableSelectionElement.prototype.deleteRow = function(index){};

function HTMLTableRowElement(){};
HTMLTableRowElement.prototype = new HTMLElement();

HTMLTableRowElement.prototype.rowIndex=0;

HTMLTableRowElement.prototype.sectionRowIndex=0;

HTMLTableRowElement.prototype.cells = new HTMLCollection();

HTMLTableRowElement.prototype.align="";

HTMLTableRowElement.prototype.bgColor="";

HTMLTableRowElement.prototype.ch="";

HTMLTableRowElement.prototype.chOff="";

HTMLTableRowElement.prototype.vAlign="";

HTMLTableRowElement.prototype.insertCell = function(index){return new HTMLElement();};

HTMLTableRowElement.prototype.deleteCell = function(index){};

function HTMLTableCellElement(){};
HTMLTableCellElement.prototype = new HTMLElement();

HTMLTableCellElement.prototype.cellIndex=0;

HTMLTableCellElement.prototype.abbr="";

HTMLTableCellElement.prototype.align="";

HTMLTableCellElement.prototype.axis="";

HTMLTableCellElement.prototype.bgColor="";

HTMLTableCellElement.prototype.ch="";

HTMLTableCellElement.prototype.chOff="";

HTMLTableCellElement.prototype.colSpan=0;

HTMLTableCellElement.prototype.headers="";

HTMLTableCellElement.prototype.height="";

HTMLTableCellElement.prototype.noWrap=false;

HTMLTableCellElement.prototype.rowSpan=0;

HTMLTableCellElement.prototype.scope="";

HTMLTableCellElement.prototype.vAlign="";

HTMLTableCellElement.prototype.width="";

function HTMLFrameSetElement(){};
HTMLFrameSetElement.prototype = new HTMLElement();

HTMLFrameSetElement.prototype.cols="";

HTMLFrameSetElement.prototype.rows="";

function HTMLFrameElement(){};
HTMLFrameElement.prototype = new HTMLElement();

HTMLFrameElement.prototype.frameBorder="";

HTMLFrameElement.prototype.longDesc="";

HTMLFrameElement.prototype.marginHeight="";

HTMLFrameElement.prototype.marginWidth="";

HTMLFrameElement.prototype.name="";

HTMLFrameElement.prototype.noResize=false;

HTMLFrameElement.prototype.scrolling="";

HTMLFrameElement.prototype.src="";

HTMLFrameElement.prototype.contentDocument= new HTMLDocument();

function HTMLIFrameElement(){};
HTMLIFrameElement.prototype = new HTMLElement();

HTMLIFrameElement.prototype.align="";

HTMLIFrameElement.prototype.frameBorder="";

HTMLIFrameElement.prototype.height="";

HTMLIFrameElement.prototype.longDesc="";

HTMLIFrameElement.prototype.marginHeight="";

HTMLIFrameElement.prototype.marginWidth="";

HTMLIFrameElement.prototype.name="";

HTMLIFrameElement.prototype.scrolling="";

HTMLIFrameElement.prototype.src="";

HTMLIFrameElement.prototype.width="";

HTMLIFrameElement.prototype.contentDocument= new HTMLDocument();

function CSS2Properties(){};
CSS2Properties.prototype = new Object();