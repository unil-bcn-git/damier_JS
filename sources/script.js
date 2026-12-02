

class damier {
    constructor(rows, columns) {
        this.rows = rows;
        this.columns = columns;
        this.table = document.createElement("table");
        this.table.id = "id_table";
    }

     reset_damier(rows, columns) {
        this.rows = rows;
        this.columns = columns;
    }

    draw_damier(){
        console.log("enter draw_damier");
        const container = document.getElementById("table-container");
        this.table = document.createElement("table");
        this.table.id = "id_table";
        this.table.className = "board";

        for (let index_rows = 0; index_rows < this.rows; index_rows++) {
            const row = document.createElement("tr");
            for (let index_columns = 0; index_columns < this.columns; index_columns++) {
            const cell = document.createElement("td");
            row.appendChild(cell);
            }
            this.table.appendChild(row);
        }
        container.appendChild(this.table);
        console.log("exit draw_damier");

    }   

    clear_damier(){
        var removeTab = document.getElementById('id_table').parentElement.removeChild(removeTab);
    }
}


    function draw_chessboard(rows, columns) {

        const container = document.getElementById("table-container");
        var table = [];

        table = document.createElement("table");

        table.id = "id_table";
        
        table.className = "board";
        for (let index_rows = 0; index_rows < rows; index_rows++) {

            const row = document.createElement("tr");

            for (let index_columns = 0; index_columns < columns; index_columns++) {
            
                const cell = document.createElement("td");
                cell.innerHTML = `${index_rows+1}. ${index_columns+1}`;
                row.appendChild(cell);
            
            }
            
            table.appendChild(row);
        }
        container.appendChild(table);
    }



    function draw_second_chessboard(rows, columns) {

        const container = document.getElementById("table-container2");
        var table = [];

        table = document.createElement("table");

        table.id = "id_table1";
        
        table.className = "table1";
        let white_colour_flag = false;
        for (let index_rows = 0; index_rows < rows; index_rows++) {

            const row = document.createElement("tr");

            for (let index_columns = 0; index_columns < columns; index_columns++) {
            
                let cell = document.createElement("td");

                cell.innerHTML = `${index_rows+1}. ${index_columns+1}`;
                if (white_colour_flag){
                    cell.setAttribute('class', 'red_tile1');
                } else {
                    cell.setAttribute('div', 'black_tile1');
                }

                row.appendChild(cell);   
            }
            
            table.appendChild(row);
        }
        container.appendChild(table);
    }


/*
        var button  = document.getElementById( "id_submit");

    button.addEventListener("submit", function(){
        var data = [];
        data[0] = document.getElementsByName('rows')[0].value;
        data[1] = document.getElementsByName('columns')[0].value;
        draw_chessboard(data[0], data[1]);
        return false;
   
    });
*/


    document.addEventListener('DOMContentLoaded', (event) => {
        document.getElementById("myForm1").addEventListener("submit", function(e) {
            e.preventDefault() // Cancel the default action
            var data = [];
            data[0] = document.getElementsByName('rows')[0].value;
            data[1] = document.getElementsByName('columns')[0].value;
            console.log(data);
            document.getElementById("table-container").innerHTML = ""; 
            draw_chessboard(data[0], data[1]);
        });
    });


    document.addEventListener('DOMContentLoaded', (event) => {
        document.getElementById("myForm2").addEventListener("submit", function(e) {
            e.preventDefault() // Cancel the default action
            var data = [];
            data[0] = document.getElementsByName('rows2')[0].value;
            data[1] = document.getElementsByName('columns2')[0].value;
            console.log(data);
            document.getElementById("table-container2").innerHTML = ""; 
            draw_second_chessboard(data[0], data[1]);
        });
    });




