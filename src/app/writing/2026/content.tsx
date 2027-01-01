import type { Block } from '@/components/Article';
import careerDecisions from './images/career-decisions.webp';
import cooking from './images/cooking.webp';
import diamonds from './images/diamonds.webp';
import dmWriteABlog from './images/dm-write-a-blog.webp';
import fallApplications from './images/fall-applications.webp';
import flowboardPost from './images/flowboard-post.webp';
import hackTheNorth from './images/hack-the-north.webp';
import newYorkBedroom from './images/new-york-bedroom.webp';
import newYorkSkyline from './images/new-york-skyline.webp';
import planeWing from './images/plane-wing.webp';
import pullUpBar from './images/pull-up-bar.webp';
import shopifyBreakfast from './images/shopify-breakfast.webp';
import simulatorArticle from './images/simulator-article.webp';
import untoOffice from './images/unto-office.webp';
import vercelDm from './images/vercel-dm.webp';
import waterlooBedroom from './images/waterloo-bedroom.webp';
import winterApplications from './images/winter-applications.webp';
import winterCampus from './images/winter-campus.webp';
import youtubeViews from './images/youtube-views.webp';

export const blocks: Block[] = [
  { type: 'p', text: '2026 was a year of many firsts, trying new things, and learning a lot about myself. As the year comes to an end, I think it’s appropriate to close it with a reflection of sorts. Many people have told me to start writing before, and I never really got around to finishing anything due to a few reasons:' },
  {
    type: 'ol',
    items: [
      'My attention span is bad and I always get distracted',
      'I cringe at my own writing after rereading so I end up scrapping it',
      'I don’t feel enough of a reflective mood during the year',
    ],
  },
  { type: 'p', text: 'However, I realize I struggle to remember anything in the past without journals or pictures. Even things in 2025 are hard to remember. It’d be a shame to forget the experiences that shape me, and I think it’d be cool to see what a past version of me was thinking/experiencing, so here’s my first blog! It’ll consist of scrappiness, raw thoughts, and no ai!' },
  { type: 'img', src: dmWriteABlog, alt: 'text messages: “when you’re free you should write a blog”, “i think writing / reflecting is always good & i feel like lot of ppl would be interested in reading it from you”' },
  { type: 'hr' },
  { type: 'h2', text: 'Stressful Winterloo' },
  { type: 'p', text: 'This semester was pretty hard because there was a lot of stress and a lot of responsibilities to balance. It consisted of balancing my first engineering job, summer recruiting, a full course load, organizing hack the 6ix, socializing, and my physical well being. It didn’t go too well. I became a victim of the freshman 15, gained 16 pounds, ate a lot of cafeteria slop, rarely hit the gym, stopped playing sports with my friends, and although we passed school, my GPA wasn’t very good.' },
  { type: 'p', text: 'However, there were ups too. I started my role at Unto Labs, where I worked part time and remotely in early January. I also gained a lot of experience interviewing and became a better engineer from these experiences. It was a lot of type 2 fun, and it paid off a lot. I also got to travel a bit this semester, spending time in SF, NYC, and Pittsburgh for hackathons and work trials.' },
  { type: 'img', src: planeWing, alt: 'plane wing over snowy fields at sunset' },
  { type: 'h3', text: 'Snowballing from 2025' },
  { type: 'p', text: 'The year started off pretty fast. I ended 2025 on a pretty good note, and a lot of that momentum carried into this year. I realized that the effort that I put in everyday and the work I did in 2025 compounded, and I was only able to see the fruits of my labour later down the line. In hindsight, I guess this is pretty obvious and lowkey sounds like bullshit but it’s easier to realize it when it actually happens. I’ll go into each specific detail later, but I’ll give a brief overview of how events tied together.' },
  { type: 'p', text: 'Before university and early 1a, I shitposted a lot more on twitter, mainly about hackathons and a side hustle I was working on with friends at the time. These tweets are deleted now because it was hard to reread my tweets and look at my previous work without cringing super hard. The side hustle didn’t go far because I was a shit engineer and didn’t know what I was doing, but one of my friends carried the distribution side, scaling it to five figure revenue from youtube shorts alone.' },
  { type: 'img', src: youtubeViews, alt: 'youtube studio list of ten videos, with view counts from 394k to 12.5m circled' },
  { type: 'p', text: 'I posted everything I worked on from each hackathon I went to, and only one went semi-viral in December 2025, but it was enough to get some inbound interviews. It was also a good talking point alongside the side hustle… though I failed to secure 90% of any presented opportunities because my skills were bad, wasn’t technical enough, or was too young.' },
  { type: 'img', src: flowboardPost, alt: 'linkedin post launching flowboard, with 1,658 reactions' },
  { type: 'p', text: 'However, this consistency helped me land Unto because it caught one of the Co-Founder’s attention on Twitter. I am incredibly fortunate and grateful that they took a bet on me this early. To be fully transparent, I did not follow the their usual pipeline for interns. I didn’t do a technical interview, and I only did a behavioural. I didn’t know there were past interns when I first sent the cold DM, nor did I know they hired on WaterlooWorks. I think it’s usually like an algorithm or a leetcode typa question because all the other interns are a lot more giga smart than me and knew their shit when it came to low level stuff so there was definitely a good technical filter!' },
  { type: 'p', text: 'I got very lucky that my past work and I guess good vibes (?) was enough because I probably would have failed that interview. It might have been low stakes for the Unto Labs team since I was going part-time for them and was an intern, but it meant the world to me. I was treated very well, received lots of mentorship, and even got to fly in and work in person for a week and a half during this term!' },
  { type: 'img', src: untoOffice, alt: 'lounge at the unto labs office with the thru logo on the wall' },
  { type: 'p', text: 'Ironically enough, these series of events led to other things happening as well! A project I worked on at Unto was similar to my work trial project at Phoebe. The work and concepts that I learned at Phoebe, translates to my work at Vercel next term really well, and so on and so forth. There’s many more things that “domino effected” their way into my life. These are just some events, but 2026 taught me that full circle moments are very real.' },
  { type: 'hr' },
  { type: 'h3', text: 'Finding my first co-op' },
  {
    type: 'p',
    text: (
      <>
        I also spent pretty much the entire semester looking for my first co-op, which was a big source of stress for me. A big reason why the search dragged on for so long was because I felt a lot of pressure to find the <em>right</em> first job.
      </>
    ),
  },
  { type: 'p', text: 'I think stressing over co-op is a pretty canon event at Waterloo, and the culture here has a lot to do with it. There’s always this underlying expectation to one-up your previous internship or climb some sort of ladder, but I don’t even know what “better” fully means. Higher salary? Bigger name?' },
  { type: 'p', text: 'Looking back, I think I also cared a lot about what other people thought of me at the time, which made me place more importance on status and other superficial things than I’d like to admit, even if I knew it wasn’t good for me.' },
  { type: 'p', text: 'I think a combination of these things led me to gamble/test my luck and keep recruiting throughout the semester. Through two warm intros, I ended up interviewing and getting an offer from Phoebe at the end of the term.' },
  { type: 'img', src: diamonds, alt: 'cartoon of two miners: one digs toward diamonds, the other gives up just before reaching them' },
  { type: 'p', text: 'There were also a lot of failures and disappointments this semester. Like I mentioned earlier, I failed a LOT LOT LOT of interviews simply because I wasn’t very good. I never really coded that much in high school, and this term exposed a lot of gaps in my fundamentals and just general technical knowledge.' },
  { type: 'p', text: 'I remember pulling up to a few interviews and deadass having no idea what I was doing. Some were closer than others, but overall the hit rates were pretty low! Luckily, I had a really good support system and a lot of friends who went out of their way to help me out, whether that was through intros, advice, etc. Eventually, we were able to land a few jobs and had a higher passing rate for interviews near the end.' },
  { type: 'img', src: winterApplications, alt: 'flow chart of 129 applications: 112 rejected or ghosted, 17 interviews, 4 offers' },
  { type: 'p', text: 'From the beginning of the year, I wanted to work for a startup in New York for the summer because I was thinking it’d be nice to explore the city during the summer, get some ownership, and go to the west coast during my winter coop term instead of the summer. I didn’t have much sense of what I was looking for, but I think I do have a lot better of a sense now.' },
  { type: 'p', text: 'One of my friends sent me a blog a while back which captures what to prioritize pretty well. For a quick TLDR, it pretty much says:' },
  {
    type: 'ol',
    items: [
      'prioritize the relationships you build when working somewhere',
      'work in a “good market”, i.e. something cool with a good growth rate',
      'new experiences and opportunities!',
    ],
  },
  { type: 'img', src: careerDecisions, alt: '“career decisions” by elad gil, a post on elad blog' },
  { type: 'hr' },
  { type: 'h3', text: 'Social life and Physical Health' },
  { type: 'p', text: 'Even though there was some stress and anxiety in the air, I never really felt sad and my mental health was still okay. This could not really be said the same for my physical health and social life though.' },
  { type: 'p', text: 'I lived in the village 1 residence during this semester, and Waterloo during the winter was atrocious. Too cold to want to go out, cafeteria food too accessible so it became easy to stress eat, air making my skin hella dry, e.t.c. it was pretty bad.' },
  { type: 'p', text: 'If I had to relive Winterloo, I would definitely try to make healthier eating habits, keep physical activity, and also get a good hand cream and lip balm.' },
  { type: 'img', src: winterCampus, alt: 'snow-covered campus path at night' },
  { type: 'hr' },
  { type: 'h2', text: 'Summer in New York' },
  { type: 'p', text: 'Following a brutal winter, I spent my first co-op term living in New York. New York was great and It was quite a transformative summer to say the least. I guess you could say I’d already been living on my own since the start of university, but this time felt very different. There’s a pretty big difference between living in residence versus finding your own housing in a foreign city where you know a lot less people.' },
  { type: 'img', src: newYorkSkyline, alt: 'brooklyn bridge and the lower manhattan skyline at night' },
  { type: 'h3', text: 'Learning to Adult in New York' },
  { type: 'p', text: 'Living alone came with a lot of freedom but also a lot of responsibilities. Living away from home in North York (the real NY) meant I could go out whenever, eat whatever, and do whatever I wanted. While this was also the case in Waterloo, there were now a lot more chores to do and no caf food.' },
  { type: 'p', text: 'Like I mentioned earlier, I got my offer pretty late into the term and had to find last minute housing. I ended up subletting from a childhood friend who went to NYU and shared a minimally furnished 2b1b with an incoming coworker who was just a mutual at the time. We grew really close over the course of the summer through Smash Bros (I play Ness and Mario) and Phoebe.' },
  { type: 'img', src: newYorkBedroom, alt: 'bedroom with just a bed, lit by a green led strip on the headboard' },
  { type: 'p', text: 'Since my childhood friend had to move out ASAP after finals, I learned how to assemble IKEA furniture pretty quickly, which I guess was also part of adulting! Knowing I was only going to be there for four months, I never really bothered to decorate the place.' },
  { type: 'p', text: 'I’ve realized how accustomed I’ve become to moving around every few months and how my entire life can pretty much be shoved into a backpack, a checked bag, and a carry-on. I often catch myself wondering where I’ll eventually settle down and when I’ll finally get to call a place home. For now though, I think there are still a lot of things I want to try and places I want to experience, and I’d like to think 2026 was just the start.' },
  { type: 'hr' },
  { type: 'h3', text: 'An internship at Phoebe' },
  { type: 'p', text: 'Phoebe was my first official coop term. It was a really fun summer, and I learned a LOT. I was one of 6 interns (5 + 1 honorary intern) during this term.' },
  { type: 'p', text: 'I had the privilege of having lots of ownership but that also came with the privilege of breaking prod, deployments, and getting tagged by CX. It was definitely something I am grateful to experience because it made me learn a lot.' },
  { type: 'p', text: 'We were also greatly encouraged to talk about what we worked on! We had demos in our end of week review every Friday, and we were also encouraged to write blogs. I wrote my first article during the summer and it’s my first writing piece before this one.' },
  {
    // X's embed shows articles as a bare link, so this one stays a linked screenshot.
    type: 'img',
    href: 'https://x.com/austinjian_/status/2087977300406976682',
    src: simulatorArticle,
    alt: 'article on x titled “the 24/7 simulator that finds our bugs before customers do”',
  },
  { type: 'p', text: 'The culture was also very good and the average employee age was young. People were passionate about their work and it was easy to become buddy buddy with people because people were chill and fun to make jokes with. I remember it being bittersweet in August when all the interns left. The office noise levels probably decreased a lot afterwards.' },
  {
    type: 'img',
    href: 'https://x.com/casperdongg/status/2118842214478397913',
    src: pullUpBar,
    alt: 'post by casper dong: “15$ amazon pull-up bar is elite office morale”, with austin’s score of 18½ circled on the door frame',
  },
  { type: 'hr' },
  { type: 'h2', text: 'A different approach to the fall semester' },
  { type: 'p', text: 'After many lessons learned from the summer and winter, I went into my 2nd year with more intention. Writing this at the end of the semester, I am now pre-uwaterloo weight but with more muscles because we accidentally bulked. I lived off campus, ate cleaner this term, slept more, and dropped more responsibilities.' },
  { type: 'p', text: 'I stopped recruiting at the end of September, and balanced school and a job for the rest of the term (more on this next section). Ironically enough, school went better than first year despite less a harder course load!' },
  { type: 'img', src: waterlooBedroom, alt: 'off-campus bedroom with a bed, desk and wall-mounted tv' },
  { type: 'h3', text: 'Hack the North' },
  { type: 'p', text: 'Hack the North also happened in the second week of school! I hadn’t been to a hackathon since early 2026 because I was getting pretty tired of them and felt like I was learning less and less with each one. I don’t really want to pump and dump projects anymore and would much rather spend my time building things that last.' },
  { type: 'p', text: 'I’d already decided going into Hack the North that it would be my last hackathon, so I’m really happy we got to win it all and end on a high note! Considering how big of a role hackathons played in helping me break into tech, I don’t think I could’ve asked for a better way to end things.' },
  {
    type: 'tweet',
    url: 'https://x.com/austinjian_/status/2101773904502989278',
    src: hackTheNorth,
    alt: 'post on x: “we won overall @hackthenorth & @openai’s prize track!”, with photos from the stage',
  },
  { type: 'h3', text: 'The big tech life' },
  { type: 'p', text: 'I got a bit of a taste of the big tech life this term by balancing Shopify with school. I wasn’t actively looking for a fall internship, nor did I have to interview. I previously had an offer to join in the summer and was fortunate enough to have them circle back with an offer for the fall.' },
  { type: 'p', text: 'The work environment was definitely different than what I was used to. I worked on Point of Sale systems which was something new. I went to intern socials, spent time in Toronto, and have a lot more clarity in what type of work I want to do in the future.' },
  { type: 'img', src: shopifyBreakfast, alt: 'breakfast tray with egg rolls, a croissant and a granola bowl with berries' },
  { type: 'h3', text: 'Recruiting pt 2' },
  { type: 'p', text: 'Recruiting went a lot smoother this term! I didn’t apply to too many jobs, and I was more confident in my abilities this term. I am very glad it didn’t drag throughout the whole semester again otherwise it would be super stressful all over again.' },
  { type: 'p', text: 'While the pass rate still isn’t the best, I think it’s improvement!' },
  { type: 'img', src: fallApplications, alt: 'flow chart of 4 applications: 3 rejected, 1 job' },
  { type: 'p', text: 'In January, I’ll be joining Vercel in San Francisco. I’ll be working on Eve, which is hype. I think it will be a lot easier for me to put in effort and I’m gonna push myself to take initiative to suggest ideas and actually do some good work.' },
  { type: 'img', src: vercelDm, alt: 'dm from guillermo rauch: “excited to work with you”, answered with “thank you for this opportunity”' },
  { type: 'h3', text: 'Life outside work' },
  { type: 'p', text: 'This term I also made an effort to do things outside of work more. I started to cook, I went out with friends more, played badminton again, and built stronger relationships. It kept me more sane and I was overall a lot happier this term.' },
  {
    type: 'img',
    src: cooking,
    alt: 'trimming a large cut of beef on a cutting board in the kitchen',
    caption: 'ordering a giant steak block from costco and cutting it into 20 steaks',
  },
  { type: 'hr' },
  { type: 'h2', text: '2027 outlooks' },
  { type: 'p', text: 'There’s less than an hour before January 1st, so that’s why the end is a bit chopped and shorter than the beginning.' },
  { type: 'p', text: '2025 was about getting my foot in the door while 2026 was about trying new things and figuring out what I actually want.' },
  { type: 'p', text: 'My manager at Unto once said something along the lines of, “Sometimes the best way to get clarity is to go deep into something rather than constantly hopping from one thing to another.”' },
  { type: 'p', text: 'I think that’s what I want 2027 to be about. I want to go deep into something and actually get good at something.' },
  { type: 'p', text: 'I also want to make something cool and really see it through. Some of my greatest sources of pride and joy during COVID were the Valorant clip dumps I posted on TikTok and the Minecraft Bedwars block clutch montages I uploaded to YouTube.' },
  { type: 'p', text: 'When it comes to tech, I’ve tried making a few apps here and there, running faceless social media accounts and looking into other things of this nature, but I’ve never really committed or trenched hard enough to see any results.' },
  { type: 'p', text: 'Thank you to everyone who made 2026 beautiful :). Onwards!' },
];
