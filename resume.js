function load_skills() {
    var skills = [
        "Verilog",
        "MATLAB",
        "C/C++",
        "Python",
        "HTML/CSS",
        "JavaScript",
        "Circuit Analysis",
        "PCB Design",
        "Assembly",
        "VLSI Design",
        "PCIe",
        "FPGA",
        "Microcontrollers",
        "Altera Quartus",
        "ModelSim",
        "Linux", 
        "Git"
    ];

    skills.sort();

    for (var i=0; i<skills.length; i++) {
        span_string = "<span class='badge badge-skills'> " + skills[i] + " </span> &nbsp;";
        $("#skills-list").append(span_string);
    }
}



$(document).ready(function () {
    var award_closed = true;
    var resume_extended = true;

    load_skills();

    $(".hidden").hide();
    $(".resume").hide();
    $(".job-details").hide();
    $(".details").hide();
    $(".resume-extended").hide();


    $(".job").click(function () {
        var job = this.id;
        $("#" + job + "-details").animate({
            height: "toggle"
        });

    });

    $("#award").click(function() {
        $("#award-details").animate({
            height: "toggle"
        });

        if (award_closed) {
            $("#award").html($("#award").html().replace("down", "up"));
            award_closed = false;
        }
        else {
            $("#award").html($("#award").html().replace("up", "down"));
            award_closed = true;
        }
    });

    $("#resume-extended").click(function() {
        $("#resume-extended-details").animate({
            height: "toggle"
        });

        if (resume_extended) {
            $("#resume-extended").html($("#resume-extended").html().replace("down", "up"));
            resume_extended = false;
        }
        else {
            $("#resume-extended").html($("#resume-extended").html().replace("up", "down"));
            resume_extended = true;
        }
    });
})