export interface Guide {
  slug: string;
  title: string;
  metaDescription: string;
  intro: string;
  sections: { heading: string; body: string }[];
  relatedProductIds: string[];
}

export const guides: Guide[] = [
  {
    slug: 'majnu-vs-laila-vs-dream',
    title: 'Majnu vs Laila vs Dream — Konsa Perfume Aap Ke Liye Hai?',
    metaDescription: 'Majnu, Laila aur Dream ka muqabla: lasting, mauqa, mosam aur kis ke liye behtareen. Zarbadshah ki royal collection ki mukammal rehnumai.',
    intro: 'Zarbadshah ki teen khushbuen teen mukhtalif mizaj rakhti hain. Ye rehnuma aap ko batayegi ke konsi khushbu aap ke mauqe, mosam aur pasand ke liye behtareen hai — sachhe lasting numbers ke saath.',
    sections: [
      { heading: 'Majnu — Gehri, purkashish, raat ki khushbu', body: 'Majnu leather, saffron aur amber ka gehra imtizaj hai. Lasting 12+ ghante hai aur pehle 2–3 ghante projection mazboot rehti hai. Ye un mardon ke liye hai jo pur-aitmad aur yaadgar impression chahte hain. Sardi ki raaton, dinner aur khaas mauqon par behtareen hai. Agar aap halki, barely-there khushbu pasand karte hain to Majnu aap ke liye nahi hai.' },
      { heading: 'Laila — Narm, romantic, din ki khushbu', body: 'Laila gulab, peony aur white musk ki narm khushbu hai. Lasting 6–8 ghante hai aur projection qareeb rehti hai — office aur college ke liye mozoon. Ye un khawateen ke liye hai jo nazaakat aur safai pasand karti hain. Agar aap kamre bhar mein phailne wali khushbu chahti hain to Laila ke bajaye Majnu ya Dream dekhen.' },
      { heading: 'Dream — Taaza, saaf, har roz ki khushbu', body: 'Dream bergamot, samandari hawa aur lavender ki taaza khushbu hai jo mard aur khawateen dono ke liye hai. Lasting 8–12 ghante hai aur projection darmiyani hai — na zyada tez, na zyada halki. Rozana istemal, office aur safar ke liye behtareen hai. Agar aap ko masaledar ya leathery khushbu chahiye to Dream aap ke liye nahi hai.' },
      { heading: 'Teeno aik saath — Royal Trio Combo', body: 'Agar aap har mauqe ke liye alag khushbu chahte hain ya gift dena hai, to Royal Trio Combo (3 × 50ml) Rs. 5,999 mein teeno khushbuen deta hai — alag alag kharidne par Rs. 6,897 lagte hain, yani Rs. 898 ki bachat. Yaqeen na ho to pehle 5ml Tester (Rs. 499) se apni pasand azma lein.' }
    ],
    relatedProductIds: ['majnu', 'laila', 'dream', 'royal-trio-combo']
  },
  {
    slug: 'perfume-lasting-guide',
    title: 'Perfume Kitni Der Rehta Hai? Longevity aur Sillage ki Rehnumai',
    metaDescription: 'Longevity aur sillage mein farq, perfume zyada der tak rehne ke tareeqe, aur Majnu, Laila, Dream ki asal lasting. Zarbadshah Perfume Talk rehnuma.',
    intro: 'Perfume kharidte waqt do sawal sab se ahem hain: khushbu kitni der rahegi, aur kitni door tak mehsoos hogi? Pehle ko longevity aur doosre ko sillage kehte hain. Ye rehnuma dono ka farq aur khushbu ko zyada der tak rakhne ke tareeqe batati hai.',
    sections: [
      { heading: 'Longevity vs Sillage', body: 'Longevity ka matlab hai khushbu jild ya kapron par kitni der tak rehti hai. Sillage ka matlab hai aap ke guzarne ke baad khushbu ki lehar kitni door tak mehsoos hoti hai. Aik perfume zyada der reh sakta hai lekin qareeb mehsoos ho (jaise Laila), aur koi pehle ghanton mein door tak phail sakta hai (jaise Majnu). Dono ka tawazun hi achhi khushbu ki pehchan hai.' },
      { heading: 'Zarbadshah khushbuon ki asal lasting', body: 'Majnu 12+ ghante rehta hai aur pehle 2–3 ghante mazboot projection deta hai. Dream 8–12 ghante rehta hai darmiyani projection ke saath. Laila 6–8 ghante rehti hai aur narm, qareeb mehsoos hoti hai. Ye numbers aam istemal par hain; jild ki qism aur mosam se farq par sakta hai — khushk jild par khushbu kam, nami wali jild par zyada der rehti hai.' },
      { heading: 'Khushbu zyada der tak rakhne ke tareeqe', body: 'Perfume nabz wali jaghon par lagayen: kalai, gardan ke kinare aur kohni ke andar. Ragden mat — dabaa kar lagayen taake notes kharab na hon. Moisturizer ya vaseline ki halki teh pehle lagane se khushbu zyada der rehti hai. Kapron par spray karne se lasting aur barh jati hai, lekin resham par pehle chhota test kar lein. Bottle ko dhoop aur garmi se door, thandi jagah rakhen.' },
      { heading: 'Kitne spray kafi hain?', body: 'Majnu jaise tez perfume ke 2–3 spray kafi hain. Dream ke 3–4 spray rozana ke liye mozoon hain. Laila ke 3–5 spray narm aur khubsoorat asar dete hain. Zyada spray se khushbu behtar nahi hoti, sirf tez ho jati hai — kam spray, sahi jagah, yahi shahi tareeqa hai.' }
    ],
    relatedProductIds: ['majnu', 'dream', 'laila', 'tester-5ml']
  },
  {
    slug: 'perfume-gift-guide-pakistan',
    title: 'Pakistan Mein Perfume Gift Guide — Eid, Shadi aur Khaas Mauqe',
    metaDescription: 'Pakistan mein perfume gift karne ki rehnumai: kis ke liye konsi khushbu, gift wrapping, Cash on Delivery aur Royal Trio Combo gift set.',
    intro: 'Perfume Pakistan mein sab se pasandeeda tohfon mein se hai — Eid ho, shadi ho ya kisi ki salgirah. Ye rehnuma batati hai ke kis ke liye konsi Zarbadshah khushbu behtareen tohfa hai.',
    sections: [
      { heading: 'Mardon ke liye tohfa', body: 'Majnu un mardon ke liye behtareen hai jo pur-aitmad aur numayan khushbu pasand karte hain — khaas tor par sardi ke mosam aur raat ke mauqon ke liye. Agar aap ko un ki pasand ka yaqeen nahi to Dream mehfooz intekhab hai: taaza, saaf aur har kisi ko pasand aane wali.' },
      { heading: 'Khawateen ke liye tohfa', body: 'Laila narm phoolon wali khushbu hai jo zyada tar khawateen ko pasand aati hai — gulab aur white musk ka khubsoorat imtizaj. Rozana istemal ke liye bhi mozoon hai, is liye ye tohfa almari mein band nahi rahega.' },
      { heading: 'Royal Trio Combo — sab ke liye aik tohfa', body: 'Jab pasand ka yaqeen na ho to Royal Trio Combo (3 × 50ml, Rs. 5,999) behtareen hai: Majnu, Laila aur Dream teeno aik saath. Gift wrapping checkout par Rs. 250 mein add ho sakti hai taake tohfa tayyar haalat mein pohanchay. Cash on Delivery poore Pakistan mein dastiyab hai, dispatch 24 ghanton mein aur delivery 3–5 working days mein hoti hai.' }
    ],
    relatedProductIds: ['royal-trio-combo', 'majnu', 'laila', 'dream']
  }
];
