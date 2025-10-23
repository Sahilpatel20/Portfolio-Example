// Ensure DOM is fully loaded before running scripts
document.addEventListener("DOMContentLoaded", () => {
    // Mini circle follower
    function circleMouseFollower(xscale, yscale) {
        const minicircle = document.querySelector("#minicircle");
        window.addEventListener("mousemove", (e) => {
            if (!minicircle) return;
            minicircle.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%) scale(${xscale}, ${yscale})`;
        });
    }

    // GSAP animation for first page
    function firstPageAnim() {
        console.log(document.querySelectorAll(".boundingelem")); // Debug element selection
        var tl = gsap.timeline();

        tl.from("#nav", {
            y: "-10",
            opacity: 0,
            duration: 1.5,
            ease: "expo.inOut",
        })
            .to(".boundingelem", {
                y: 0,
                ease: "expo.inOut",
                duration: 2,
                delay: -1,
                stagger: 0.2,
            })
            .from("#herofooter", {
                y: -10,
                opacity: 0,
                duration: 1.5,
                delay: -1,
                ease: "expo.inOut",
            });
    }

    // Locomotive Scroll initialization
    function initLocomotiveScroll() {
        const scroll = new LocomotiveScroll({
            el: document.querySelector("#main"),
            smooth: true,
        });
    }
    function CircleChaptaKaro() {
        var xscale = 1;
        var yscale = 1;

        var xprev = 0;
        var yprev = 0;
        window.addEventListener("mousemove", function (dets) {

            xscale = gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev);
            yscale = gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev);

            xprev = dets.clientX
            yprev = dets.clientY

            circleMouseFollower(xscale, yscale);
        })
    }


    // Run animations and initialize scroll
    firstPageAnim();
    setTimeout(initLocomotiveScroll, 2500); // Delay to allow GSAP animation to complete
    circleMouseFollower(1, 1);
});


// teeno element ko sleect karo, uske baad teeno par ek mousemove lagao, jab mousemove ho to ye pata karo ki mouse kaha par hai, jiska matlab hai mouse ki x and y position pata karo, ab mouse ki x y position ke badle us image ko show karo and us image ko move karo, move karte waqt rotate karo, and jaise jaise mouse tez chale waise waise rotation bhi tez ho jaye

document.querySelectorAll(".elem").forEach(function (elem) {
    var rotate = 0;
    var diffrot = 0;

    elem.addEventListener("mouseleave", function (dets) {
        gsap.to(elem.querySelector("img"), {
            opacity: 0,
            ease: Power3,
            duration: 0.5,
        });
    });

    elem.addEventListener("mousemove", function (dets) {
        var diff = dets.clientY - elem.getBoundingClientRect().top;
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;
        gsap.to(elem.querySelector("img"), {
            opacity: 1,
            ease: Power3,
            top: diff,
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
        });
    });
});