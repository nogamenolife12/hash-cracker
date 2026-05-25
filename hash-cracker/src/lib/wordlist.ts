// ─────────────────────────────────────────────
//  Wordlist — common passwords + numeric pads
//  Kept in its own file so it can be swapped
//  out for a larger list (or fetched remotely).
// ─────────────────────────────────────────────

const BASE: string[] = [
  "password","123456","password123","admin","letmein","welcome","monkey","dragon","master","hello",
  "qwerty","abc123","111111","superman","batman","trustno1","iloveyou","sunshine","princess","football",
  "shadow","pass","michael","login","654321","1234","12345","123456789","1234567","12345678",
  "1234567890","0987654321","qwertyuiop","asdfghjkl","zxcvbnm","qazwsx","edcrfv","tgbyhn",
  "secret","hunter2","correct","horse","staple","battery","test","hello123","pass123","admin123",
  "root","toor","user","guest","demo","sample","alpine","changeme","temp","temporary",
  "spring","summer","autumn","winter","january","february","march","april","may","june",
  "july","august","september","october","november","december","monday","tuesday","wednesday",
  "password1","password2","password!","pa$$word","p@ssword","p@$$w0rd","passw0rd","P@ssword1",
  "abc","test1","test123","1111","2222","3333","4444","5555","6666","7777","8888","9999","0000",
  "soccer","baseball","basketball","tennis","hockey","golf","swimming","running","cycling",
  "love","hate","god","sex","hot","cool","nice","good","best","top","new","old","big","small",
  "system","network","server","database","backup","archive","secure","private","public","local",
  "mypassword","mypass","myadmin","mylogin","myaccount","myuser","myname","myhome","mylife",
  "computer","laptop","desktop","mobile","tablet","phone","router","switch","firewall","proxy",
  "charlie","thomas","jessica","jennifer","joshua","andrew","daniel","robert","william","james",
  "george","richard","joseph","david","christopher","jason","ryan","nicholas","eric",
  "orange","apple","banana","cherry","grape","mango","melon","lemon","peach","plum","kiwi",
  "red","blue","green","yellow","purple","black","white","grey","pink","cyan","magenta",
  "happy","sad","angry","calm","brave","weak","strong","smart","dumb","fast","slow",
  "monkey123","dragon123","master123","hello123","qwerty123","shadow123","sunshine123",
  "welcome1","letmein1","pass1234","secure1","pass@123","admin@123","root123","toor123",
  "passpass","adminadmin","testtest","useruser","guestguest","demopass","temppass",
  "Password","Admin","Secret","Login","Welcome","Master","Shadow","Dragon","Monkey","Letmein",
  "PASSWORD","ADMIN","SECRET","LOGIN","WELCOME","MASTER","SHADOW","DRAGON","MONKEY",
  "pass1","pass12","pass123","pass1234","pass12345","pass123456",
  "abc1","abc12","abc123","abc1234","abc12345","abc123456",
];

const NUMERIC_PAD: string[] = Array.from({ length: 1000 }, (_, i) =>
  String(i).padStart(4, "0")
);

const PREFIXED: string[] = ["password", "admin", "user", "test", "root"].flatMap(w =>
  Array.from({ length: 100 }, (_, i) => `${w}${i}`)
);

// Deduplicate before export
export const WORDLIST: readonly string[] = [
  ...new Set([...BASE, ...NUMERIC_PAD, ...PREFIXED]),
];
