enum WeekDays {
    Monday = "Thứ Hai",
    Tuesday = "Thứ Ba",
    Wednesday = "Thứ Tư",
    Thursday = "Thứ Năm",
    Friday = "Thứ Sáu",
    Saturday = "Thứ Bảy",
    Sunday = "Chủ Nhật"
}

function printEnumValues<T extends object>(enumObj: T): void {
    Object.values(enumObj).forEach((v) => {
        console.log(v);
    });
}

printEnumValues(WeekDays);
