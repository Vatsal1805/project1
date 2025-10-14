let tl=gsap.timeline();
tl.from("#nav h3",{
    y:-50,
    opacity:0,
    duration: 0.6,
    delay: 0.3,
    stagger: 0.2
})

tl.from("#main h1",{
    x:-200,
    opacity:0,
    duration: 0.6,
    stagger: 0.3
})

tl.from("img",{
    x:200,
    opacity:0,
    rotate:40,
    duration: 0.6,
    stagger: 0.3,

})