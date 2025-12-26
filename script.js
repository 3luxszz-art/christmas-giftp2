const text = `
Ok, so I know I made you a different letter the other day about everything like how you’re a good friend to me and you mean a lot to me and stuff like that but this one is about what I was talking about earlier.

So basically, how do I say this without making it weird I feel the way I feel because, one, I know you and Sergio are eventually always going to make up and get back together. I just know it will always happen. And two, when we talk, it’s so idk I forget that we’re only friends, and at times, yk, whatever.

I guess me explaining it in the simplest way possible is that I like you. You don’t feel the same way about me, and then I get all emotional and realize that maybe we won’t ever be more than friends. Then I realize that I’m not Sergio and yk stuff like that. And at this point, I don’t even care if Sergio sees this or anything else that I say.

Although I do like you, I value our friendship more anyway. Enough with that.

Merry Christmas. I bought you something I think you would like. I’m not telling you what it is. I don’t know when it’s going to come, but whenever it does and I see you and I have it, I will give it to you hopefully during then we still talk and I’m able to give it to you.

Anyway, I am thanking you again for being there and being my friend. You have helped me through so much, even when I was at one of the lowest points in my life. It probably didn’t seem that way, but it was. Just you being there made everything so much better. You’re the one person I can lean on about anything, and this nor is the other letter I wrote anywhere near the gift you deserve. It’s the only thing I can offer as of right now, whether you like it or not.

I just want you to know that I don’t think there’s anything I could give you to repay what you have done for me. Your friendship is that important and special to me.

New Year’s With this year coming to an end and the new year in a few days, I just want to say I hope this new year is much better than the last. I know you had some rough moments during this year, and I hope I was able to brighten them up just even a little. If not, then I’m sorry, and I failed at being a good friend toward you.

I hope everything this year is 20 times better than it was like school, your friendships, your relationships with family, and Sergio. Anything that was negative, I hope it turns itself around and becomes positive and good, because you deserve that. You deserve to be happy and have so many good things in your life.

You’re a good person with a good heart who deserves nothing less than the best, and I hope you know that and always remember it. Even if you’re in the wrong, I will always take your side. I’m here for you no matter what, and if you ever need me for anything, I will be there for you.

I don’t want to say too much in these letters, but Merry Christmas and Happy Early New Year’s, Bella. You’re the best kind of friend, and I wouldn’t ever replace you.
Merry Christmas 🤍
`;

let i = 0;
const speed = 45;

function type() {
  const el = document.getElementById("typed-text");
  if (!el) return; // safety
  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, speed);
  }
}

document.addEventListener("DOMContentLoaded", type);
