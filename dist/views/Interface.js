export default class Interface {
    static handlerCreateTask() {
        this.newTaskName = document.getElementById("newTaskName");
    }
}
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["USER"] = 1] = "USER";
    Role[Role["MODO"] = 2] = "MODO";
})(Role || (Role = {}));
let bdd = {
    users: [
        {
            firstname: "hello",
            lastname: "dos",
            role: Role.ADMIN,
        },
    ],
};
