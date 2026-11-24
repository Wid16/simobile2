<?php

// connect to database
require "./connection.php";

// take from category
$sqli="SELECT * FROM categories ORDER BY id";
$result=$conn->query($sqli);

if(!$result) {
    http_response_code(500);
    echo json_encode([
        "result" => "error",
        "message" => "gagal mengambil data kategori"
    ]);

    $conn->close();
    exit();
}

$data=[];

// read every row from result
while($row=$result->fetch_assoc()) {
    // add row to data array
    $data[]=$row;
}

// return data as JSON
echo json_encode($data);

//close connection
$conn->close();
?>