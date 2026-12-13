export default function Letter({ onReplay, titleRef }) {
  return (
    <section className="letter" aria-labelledby="letter-title">
      <h2 id="letter-title" tabIndex={-1} ref={titleRef}>O gece saat yedi olmuştu.<br />Ben hâlâ sana yazacak bir şey arıyordum.</h2>
      <p style={{ '--step': 1 }}>Şimdi de gün içinde komik bir şey olunca aklıma ilk “Bunu ona anlatayım” geliyor.</p>
      <p className="closing" style={{ '--step': 2 }}>İyi ki denk geldik, güzelim.</p>
      <p className="aside" style={{ '--step': 3 }}>Gülümsediysen bana da söyle. Buradan göremiyorum.</p>
      <button id="replay" style={{ '--step': 4 }} onClick={onReplay}>Bir daha</button>
    </section>
  );
}
