import java.util.ArrayList;

public class Nada {

    public static void main(String[] args) {

        int edad = 26;
        String nombre = "Omar";
        ArrayList<String> verduras = new ArrayList<>();

        verduras.add("patata");

        System.out.printf("me llamo %s tengo %d años y me gustan las %s \n", nombre, edad, verduras.get(0));

    }

}

class Otro {
    public static void main(String[] args) {
        System.out.println("otro");
    }
}
