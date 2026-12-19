// $(document).ready(() => {
//   $("#title").text("CampusHub | Events");
//   $(".event-card").css({ "background-color": "lightblue" });
// });


$(() => {
    $("#title").text("CampusHub | Events");
    $(".event-card").css({ "background-color": "lightblue" });
    console.log("Hello world")

    const text = $("#title").text();
    console.log("Text:", text)

    $("#title").html("<p>Events</p>")

    const name = $("#name").val();
    console.log("name:", name)

    $("#name").val("Tech Conference")

    const link = $("#event-link").attr("href");

    const updatedLink = $("#event-link").attr("href", "https://www.google.com")
    console.log("link:", link, updatedLink.val())

    const updatedImage = $(".event-image").attr("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG1-TC6nEK26DsoLy79DiwgXkYDpVkp2vyFLV82nnkdQ&s=10")

    $(".event-card").css({
        "background-color": "#f0f4ff",
        "padding": "20px",
        "border-radius": "12px"
    })

    $("#intro-text").addClass("highlight");
    $("#intro-text").removeClass("highlight")
    $("#intro-text").toggleClass("highlight")

    $("#eventList").append("<li>Tech Conference</li>")
    $("#eventList").prepend("<li>Hackathon</li>")

    $("#eventList").before("<h2>Upcoming Events</h2>")
    $("#eventList").after("<p>New events coming soon!</p>")

    // $(".event-card").remove();

    // $(".event-card").empty();

    $("#showButton").on("click", () => {
        console.log("Button clicked");
    })


    $(".event-card").on("click", function() {
        $(this).toggleClass("highlight")
    })

    $("#aside").hide();

    $("#showAside").on("click", () => {
        $("#aside").slideToggle();
        $("#aside").fadeIn(1000)
    })

    $("#box").animate({
        left: "200px",
        opacity: 0.5,
        width: "100%"
    }, 1000)

    // $.get(
    //     "https://jsonplaceholder.typicode.com/posts",
    //     (data) => {
    //         console.log("data", data)
    //     }
    // )

    $("#loadPosts").on("click", () => {
        $.get(
            "https://jsonplaceholder.typicode.com/posts",
            (data) => {

                $("#postsContainer").empty();

                data.slice(0,5).forEach((post) => {

                    $("#postsContainer").append(
                        `<div class="event-card" style="margin-bottom: 10px;">
                            <h3>${post.title}</h3>
                            <p>${post.body}</p>
                        
                        </div>
                        `
                    )
                })
            }
        )
    })

    $.getJSON(
        "https://jsonplaceholder.typicode.com/posts",
        (data) => {
            console.log("data", data)
        }
    )
})