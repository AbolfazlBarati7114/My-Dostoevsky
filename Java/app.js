let CircaDivJS = document.querySelector(".CircaDiv");
let TextWellcome = document.querySelector(".TextWel")
let TextMeetingJS = document.querySelector(".TextMeeting");
let TextNameJS = document.querySelector(".TextName");
let scrollDivJS = document.querySelector(".scrollDiv");
let TextMakeingJS = document.querySelector(".TextMakeing");
let BoxTextJS = document.querySelector(".BoxText");
let CircaScrollJS = document.querySelector(".CircaScroll");
let DescriptionTextJS = document.querySelector(".DescriptionText")
let ChildBoxJS = document.querySelector(".ChildBox");
let ScrollBarTitleJS = document.querySelector(".ScrollBarTitle");
// .....................................
TextNameJS.style.marginTop = "50px";
TextWellcome.style.left = "22px";

setTimeout(() => {
    TextNameJS.style.marginTop = "10px";
    setTimeout(() => {
        DescriptionTextJS.style.opacity = 1;
        DescriptionTextJS.style.marginTop = "8px"
    }, 50);
}, 1700);

// ....................................
function animation() {
    setTimeout(() => {
        CircaDivJS.style.marginTop = "31px";
        setTimeout(() => {
            CircaDivJS.style.marginTop = "3px";
        }, 1000);
    }, 2000);
}

for (let i = 0; i < 2; i++) {
    setTimeout(() => {
        animation();
    }, i * 5000);
}

function Settimeout() {
    setTimeout(() => {
        ChildBoxJS.style.top = "-314px";
        CircaScrollJS.style.top = "50px";
        // FamilyBoxJS.style.top = "305px";
        ScrollBarTitleJS.style.left = "-412px"
    }, 5000);
    setTimeout(() => {
        ChildBoxJS.style.top = "-628px";
        CircaScrollJS.style.top = "90px";
        ScrollBarTitleJS.style.left = "-824px"

        // FamilyBoxJS.style.top = "305px";
    }, 10000);
    setTimeout(() => {
        ScrollBarTitleJS.style.left = "-1236px"

    }, 15000);
    setTimeout(() => {
        ScrollBarTitleJS.style.left = "-1648px"
    }, 20000);
}
let executes = false;
document.addEventListener("scroll", function () {

    console.log(document.documentElement.scrollTop);

    if (document.documentElement.scrollTop > 754) {
        TextWellcome.style.left = "-80px";
        TextMeetingJS.style.left = "22px";
    }
    if (document.documentElement.scrollTop < 754) {
        TextWellcome.style.left = "22px";
        TextMeetingJS.style.left = "-170px";
    }
    if (document.documentElement.scrollTop > 821 && !executes) {
        let FamilyBoxJS = document.querySelector(".FamilyBox");
        scrollDivJS.style.left = "10px";
        ChildBoxJS.style.transition = "all 1s"
        TextMakeingJS.style.right = "18%";
        Settimeout();

        executes = true;
    }
    // if (document.documentElement.scrollTop > 893) {
    //     setTimeout(() => {
    //     }, 1000);
    // }

})