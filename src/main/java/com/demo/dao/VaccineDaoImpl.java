package com.demo.dao;

	import java.io.FileNotFoundException;
	import java.io.FileReader;
	import java.io.IOException;

	import org.json.simple.JSONObject;
	import org.json.simple.JSONObject;
	import org.json.simple.parser.JSONParser;
	import org.json.simple.parser.ParseException;

	//Implementation of interface
	public class VaccineDaoImpl  implements VaccineDao {

		//Function reads JSON file and return JSON data as string
		@Override
		public String getCovidData(String preference) {
			Object obj = null;
			System.out.println("In getCoviddata that is CovidDao");
			try {
				obj = new JSONParser().parse(new FileReader(preference));
			}
			catch (FileNotFoundException e) {
				e.printStackTrace();
			} catch (IOException e) {
				e.printStackTrace();
			} catch (ParseException e) {
				e.printStackTrace();
			}
	        
			JSONObject jo = null;
			if(obj!=null)
				jo = (JSONObject) obj;
			if(jo!=null)
				return jo.toString();
			return null;
		}
	}


