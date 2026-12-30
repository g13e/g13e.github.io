---
layout: post
sections: [how-things-work]
image: /assets/images/articles/how-video-ads-work.png
title: "How video ads work: OpenRTB and VAST, simply explained"
---

You're on the sofa. You pick a show and press play, and for a moment there's only a little circle, going round.

In that moment, a few seconds of your attention may be up for auction. Computers are deciding what those seconds are worth, who gets them, and what you're about to see.

This article follows one ad through that moment: from an empty slot, through an auction, to your TV. On the way we'll open the two messages that make it possible, one written in a format called **OpenRTB** and the other in a format called **VAST**.

*Prefer to watch? [The full video is on YouTube](https://youtu.be/IG0zIcaeG-o), and so is [a one-minute version](https://youtube.com/shorts/iBwZgS8DNj0) without the technical names.*

## Two sides that have never met

On one side is the app you're watching. Let's say it's a free travel channel. Shows cost money to make, so it leaves gaps for ads and sells them. In this business, the channel is called the **publisher**.

On the other side is a company that makes cars. It has a video ad, a budget, and a rough idea of who it wants to reach. That's the **advertiser**.

It's supply and demand, with one complication. An apple can wait on the shelf until tomorrow. An ad slot can't: if nobody buys it in the next moment, it's gone.

There are also huge numbers of videos being watched, and huge numbers of advertisers. They can't all phone each other while you stare at a little circle, so each side has software that does the talking:

- The **SSP** (supply-side platform) works for the publisher. It shows the slot to as many buyers as possible and tries to get a good price.
- The **DSP** (demand-side platform) works for the advertiser. It looks at the slots on offer, picks the ones that fit, and tries not to pay too much.
- The **ad exchange** is where they meet, and where the auction runs.

In real life the lines are blurry. Many SSPs run the auction themselves, and some companies own software on both sides.

## First, someone has to ask

The story starts with the video player, which says: I have a slot, and I need an ad. That's an **ad request**.

It goes first to the publisher's **ad server**, which works a bit like a front desk. It knows which ads the channel has already sold directly and when they should run. If one is due now, it can send that ad, and there's no auction at all.

In our story, nothing is booked. So the ad server turns to the SSP, which turns the request into a question for buyers: a **bid request**.

## Reading a bid request

Here is a shortened example:

```json
{
  "imp": [{
    "video": { "maxduration": 30 },
    "bidfloor": 5.00
  }],
  "app": { "content": {
    "title": "Three days in the mountains"
  } },
  "device": {
    "devicetype": 3,
    "geo": { "country": "ITA" }
  },
  "tmax": 200
}
```

It's easier to read than it looks:

- `video` describes the slot: a video ad of up to 30 seconds
- `bidfloor` is the lowest price accepted, which we'll come back to
- `content` is what you're watching
- `devicetype` 3 means a TV connected to the internet
- `geo` is roughly where you are
- `tmax` is the time limit for answering, in milliseconds

Sometimes there's more, such as interests that someone has linked to you. How much can be shared depends on the law where you live and on your privacy choices, and the request can carry those choices too.

That's also part of the answer to a common question: how do they know you might want a car? Sometimes they only know what you're watching. Sometimes you're on a list of people who look like they're shopping for one. These lists are called **audiences**, and the software that builds and organises them has often been called a **data management platform**, or DMP.

## A common language: OpenRTB

The request goes to many companies, all running different software. They can understand it because they agreed on a common language.

It's called **OpenRTB**, and RTB stands for real-time bidding. It's a shared rulebook for what goes in the question and what an answer should look like. A seller and a buyer can do business without inventing a new language each time.

## What the winner pays

The answers come back. The running shoes offer one cent, the car offers two, and the pizza isn't interested. The floor is half a cent, so both offers count, and the car wins.

In practice, you won't hear people say "two cents". Prices are given for a thousand views, called the **CPM**. Two cents a view is a CPM of 20 dollars. The `bidfloor` of 5.00 in the example is a CPM too, which is where our half a cent comes from.

What the car company actually pays depends on the rules:

- In a **first-price auction**, you pay what you bid: two cents.
- In a **second-price auction**, you pay just a little more than the next best bid: here, just over one cent.

The second one sounds generous, but it has a logic. If winning never costs more than it has to, you can simply bid what the slot is worth to you.

Second price used to be very common. Then the industry shifted, Google's exchange made the switch in 2019, and today most exchanges use first price. So bidding software has to be careful: bid too low and you lose, bid too high and you really pay it. Aiming for the lowest bid that still wins is called **bid shading**.

It all happens against the clock. On Google's exchange, for example, buyers typically get between 80 milliseconds and one second to answer. After that, a bid doesn't count.

## Four ways to sell a slot

An auction open to everyone is only one way to sell. It helps to picture four doors:

1. **Open auction.** Any approved buyer can walk in and bid.
2. **Private auction.** There's a guest list. The publisher invites a few buyers, and only they can bid.
3. **Preferred deal.** There's no bidding. The price is already agreed, and the buyer can take each slot or leave it.
4. **Programmatic guaranteed.** The price and the number of views are agreed. The buyer has promised to buy, and the publisher has promised to deliver.

You'll also hear two broader names. "Private marketplace" always covers the second door and, for some companies, the third. "Programmatic direct" usually means the deals agreed in advance. If you're in a meeting and not sure which one people mean, ask. There's a good chance they're not sure either.

## The envelope: VAST

The car has won, but its bid doesn't contain the video. Instead, it brings a short document with instructions for the player, in a format called **VAST**, the Video Ad Serving Template.

VAST solves the same kind of problem as OpenRTB. There are many video players and many systems that serve ads. With a shared format, a player can handle ads from systems it has never worked with before.

Think of it as an envelope. Here's what's inside, shortened again:

```xml
<VAST version="4.2">
  <Ad>
    <InLine>
      <Impression>https://ads.example/shown</Impression>
      <Creatives><Creative>
        <Linear skipoffset="00:00:05">
          <Duration>00:00:30</Duration>
          <TrackingEvents>
            <Tracking event="start">https://ads.example/start</Tracking>
            <Tracking event="firstQuartile">https://ads.example/25</Tracking>
            <Tracking event="midpoint">https://ads.example/50</Tracking>
            <Tracking event="thirdQuartile">https://ads.example/75</Tracking>
            <Tracking event="complete">https://ads.example/done</Tracking>
          </TrackingEvents>
          <MediaFiles>
            <MediaFile width="1920" height="1080">https://ads.example/car-large.mp4</MediaFile>
            <MediaFile width="640" height="360">https://ads.example/car-small.mp4</MediaFile>
          </MediaFiles>
        </Linear>
      </Creative></Creatives>
    </InLine>
  </Ad>
</VAST>
```

- `Impression` is an address to call when the ad is shown
- `skipoffset` lets people skip after five seconds
- `Duration` says the ad lasts 30 seconds
- `Tracking` lists the moments to report, each with its own address
- `MediaFile` says where the ad is. There are usually several copies, and the player picks the one that suits the screen and the connection

## When a server does it instead

So far, the player has done all the work. Often it does, but many streaming services do it another way. A server asks for the ad, opens the envelope, and stitches the ad into the show before it reaches you. To your TV, it's all one long video.

That's called **server-side ad insertion**. The auction is the same and so is the envelope. It's just opened somewhere else.

## Envelopes inside envelopes

Sometimes you open the envelope and find another one inside. It says: the ad isn't here, ask this other company. That's a **wrapper**.

Wrappers are useful because several companies may want to count the same ad, such as an agency and a company that measures results. Each can add its own addresses to the list.

Following the chain is called **unwrapping**, and every envelope takes time to open. If there are too many, the request can time out. So an ad can win the auction and still never play.

## Shown isn't the same as seen

If all goes well, the ad starts and the player calls that first address: the ad was shown. This is an **impression**, and in many deals it's the moment that money is owed. The other calls follow at a quarter, half, three quarters and the end.

But an ad can be shown at the bottom of a page while you're reading the top. So there's a stricter test, the **viewable impression**. The common standard for video asks for at least half of the ad to be on screen for at least two seconds in a row.

Even that only says the ad *could* be seen. On a TV it fills the whole screen, and you might still be in the kitchen, making tea.

## When the numbers don't match

Both sides keep count, and their numbers often disagree. Usually nobody is cheating. One side might count when the ad is requested, the other when it starts to play. Switch off the TV in between, and only one of them counts you.

It's called a **discrepancy**. Small ones are part of everyday life. Large ones start long email threads.

## Back to the little circle

You pressed play, and a slot opened. A question went out in one common language, and the answers raced back. Somebody won. Instructions arrived in another common language, and the player read them, found the ad, played it, and reported back.

**Two sides that had never met did business over a few seconds of your time. And they'll do it all again for the next person who presses play.**

*This is simplified. The prices, names and code are examples, and some required parts of the code are left out. Many ads are booked in advance rather than auctioned, and an ad server often compares booked ads with auction bids instead of checking one before the other. YouTube sells its ads through Google's own systems, so this describes the wider market rather than YouTube itself.*

**Sources and further reading**

- [IAB Tech Lab: OpenRTB 2.6](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md)
- [IAB: VAST 4.0 (PDF)](https://www.iab.com/wp-content/uploads/2016/01/VAST_4-0_2016-01-21.pdf)
- [Google: how long buyers have to answer](https://developers.google.com/authorized-buyers/rtb/peer-guide)
- [Google: moving to a first-price auction](https://blog.google/products/admanager/rolling-out-first-price-auctions-google-ad-manager-partners/)
- [Google Ad Manager: the deal types](https://support.google.com/admanager/answer/2805834?hl=en)
- [IAB: Anatomy of a video impression, 2024 (PDF)](https://www.iab.com/wp-content/uploads/2024/12/IAB_Anatomy_of_a_Video_Impression_December_2024.pdf)
- [Pixalate: how common server-side ad insertion is on TV apps](https://www.pixalate.com/blog/global-q2-2024-server-side-ad-insertion-ssai-benchmark-report-for-connected-tv)
- [Google Ad Manager: why two counts differ](https://support.google.com/admanager/answer/6160380?hl=en)
