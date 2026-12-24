import './goodbye.css';

/** The only page this site serves now. Every route renders it. */
export function GoodbyePage() {
  return (
    <main className="goodbye">
      <article className="goodbye__inner">
        <svg className="goodbye__art" viewBox="0 0 132 92" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="128" height="88" rx="6" fill="#3b2013" stroke="#c9a274" strokeWidth="2" />
          <path d="M4 88 50 46M128 88 82 46" stroke="#c9a274" strokeWidth="2" opacity="0.45" />
          <path d="M4 5 66 58 128 5" stroke="#c9a274" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="66" cy="55" r="12" fill="#8f3a2c" />
        </svg>
        <h1>နှုတ်ဆက်ပါတယ်</h1>
        <p>အတူဖြတ်သန်းခဲ့တဲ့ အချိန်တွေအတွက် ကျေးဇူးတင်ပါတယ်။</p>
        <p>ရှေ့ဆက်ရမယ့် လမ်းမှာ ကျန်းမာပျော်ရွှင်ပါစေ။</p>
        <p className="goodbye__closed">
          ဒီစာမျက်နှာကို ပိတ်လိုက်ပါပြီ။ ဝင်ကြည့်လို့ မရတော့ပါ။
          <span lang="en">This page is closed. Access is no longer available.</span>
        </p>
      </article>
    </main>
  );
}
