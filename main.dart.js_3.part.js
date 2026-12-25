((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,A={
c8e(d,e){var x,w,v=null,u="\u0631\u0633\u0627\u0644\u0629 \u063a\u064a\u0631 \u0645\u0639\u0631\u0648\u0641\u0629",t="Unknown message"
switch(d){case"phrase":if(D.e.p(B.Qw,e))x=v
else x=$.l().a==="ar"?u:t
return x
case"sticker":if(D.e.p(B.P3,e))x=v
else x=$.l().a==="ar"?"\u0645\u0644\u0635\u0642 \u063a\u064a\u0631 \u0645\u0639\u0631\u0648\u0641":"Unknown sticker"
return x
case"voice":x=e.length
if(x===0||x>40)x=$.l().a==="ar"?"\u0631\u0633\u0627\u0644\u0629 \u0635\u0648\u062a\u064a\u0629 \u063a\u064a\u0631 \u0635\u0627\u0644\u062d\u0629":"Not a valid voice message"
else x=v
return x
case"text":w=D.o.aV(e)
x=w.length
if(x===0)return $.l().a==="ar"?"\u0627\u0643\u062a\u0628 \u0631\u0633\u0627\u0644\u0629 \u0623\u0648\u0644\u0627\u064b":"Write a message first"
if(x>200)return $.l().a==="ar"?"\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0637\u0648\u064a\u0644\u0629":"The message is too long"
x=$.c9e()
if(x.b.test(w))return $.l().a==="ar"?"\u0644\u0627 \u064a\u0645\u0643\u0646 \u0625\u0631\u0633\u0627\u0644 \u0631\u0648\u0627\u0628\u0637 \u0623\u0648 \u0639\u0646\u0627\u0648\u064a\u0646":"Links and addresses cannot be sent"
return v}return $.l().a==="ar"?u:t},
aki:function aki(d,e){this.a=d
this.b=e},
oA(d,e){return new A.j8(d,e)},
j8:function j8(d,e){this.a=d
this.b=e}},B
C=c[0]
D=c[2]
A=a.updateHolder(c[19],A)
B=c[22]
A.aki.prototype={
G(){return"Side."+this.b}}
A.j8.prototype={
l(d){return this.a},
$ice:1}
var z=a.updateTypes([]);(function inheritance(){var x=a.inherit
x(A.aki,C.px)
x(A.j8,C.P)})()
C.mY(b.typeUniverse,JSON.parse('{"j8":{"ce":[]}}'))
var y={d:C.a1("w<n>")};(function constants(){var x=a.makeConstList
B.P3=x(["\ud83d\ude00","\ud83d\ude0d","\ud83e\udd70","\ud83d\udc4d","\ud83c\udf89","\u2b50","\ud83c\udf08","\ud83d\udc31","\ud83d\udc36","\ud83c\udf38","\ud83c\udf4e","\ud83d\ude97"],y.d)
B.Qw=x(["p_hello","p_goodmorning","p_howareyou","p_miss","p_love","p_thanks","p_play","p_story","p_goodnight","p_call","p_win","p_sorry","p_hug"],y.d)
B.f0=new A.aki(0,"child")
B.ok=new A.aki(1,"relative")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cQX","c9e",()=>C.bV("(https?:|www\\.|://|\\.com\\b|\\.net\\b|\\.org\\b|@)",!1,!1))})()};
(a=>{a["9vpGVyv/fU0r/+OYKW87qwgTjjQ="]=a.current})($__dart_deferred_initializers__);